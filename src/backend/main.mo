import MixinStorage "blob-storage/Mixin";
import MixinAuthorization "authorization/MixinAuthorization";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Nat "mo:core/Nat";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Storage "blob-storage/Storage";
import Stripe "stripe/stripe";
import AccessControl "authorization/access-control";
import OutCall "http-outcalls/outcall";
import Principal "mo:core/Principal";
import Time "mo:core/Time";

actor {
  // Include storage support (add corresponding frontend implementation)
  include MixinStorage();

  // Include authentication and authorization helper methods
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profile Management
  public type UserProfile = {
    name : Text;
    email : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Product Management
  public type Product = {
    id : Text;
    name : Text;
    description : Text;
    additionalInfo : Text;
    priceInCents : Nat;
    inventory : Nat;
    availableSizes : [Nat];
    featured : Bool;
    collection : Text;
    images : [Storage.ExternalBlob];
  };

  // Cart System
  public type CartItem = {
    productId : Text;
    size : Nat;
    quantity : Nat;
  };

  // Customer Orders
  public type Order = {
    id : Text;
    customerId : Principal;
    customerName : Text;
    customerEmail : Text;
    address : Text;
    cartItems : [CartItem];
    totalAmountCents : Nat;
    paymentStatus : {
      #pending;
      #paid;
    };
    paymentSessionId : ?Text;
    checkoutTimestamp : Int;
  };

  // Data Storage
  let products = Map.empty<Text, Product>();
  let orders = Map.empty<Text, Order>();

  // Query Public Catalog
  public query ({ caller }) func getProduct(productId : Text) : async Product {
    switch (products.get(productId)) {
      case (null) { Runtime.trap("Product does not exist") };
      case (?product) { product };
    };
  };

  public query ({ caller }) func getProducts() : async [Product] {
    products.values().toArray();
  };

  public query ({ caller }) func getFeaturedProducts() : async [Product] {
    let featuredProducts = products.values().toArray().filter(func(p) { p.featured });
    featuredProducts;
  };

  public query ({ caller }) func getProductsByCollection(collection : Text) : async [Product] {
    let filteredProducts = products.values().toArray().filter(func(p) { p.collection == collection });
    filteredProducts;
  };

  public query ({ caller }) func searchProducts(searchText : Text) : async [Product] {
    let lowercaseSearch = searchText.toLower();
    let filteredProducts = products.values().toArray().filter(
      func(p) {
        p.name.toLower().contains(#text lowercaseSearch) or
        p.description.toLower().contains(#text lowercaseSearch)
      }
    );
    filteredProducts;
  };

  // Shopping Cart Operations
  public query ({ caller }) func calculateCartTotal(cartItems : [CartItem]) : async Nat {
    var total = 0;
    for (item in cartItems.values()) {
      switch (products.get(item.productId)) {
        case (?product) {
          if (item.quantity > 0) {
            total += product.priceInCents * item.quantity;
          };
        };
        case (null) {};
      };
    };
    total;
  };

  // Checkout and Order Processing
  public shared ({ caller }) func submitOrder(customerName : Text, customerEmail : Text, address : Text, cartItems : [CartItem]) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can submit orders");
    };

    if (cartItems.size() == 0) {
      Runtime.trap("Cart cannot be empty");
    };

    let orderId = caller.toText() # "-" # Int.toText(Time.now());
    let totalAmountCents = await calculateCartTotal(cartItems);

    let newOrder : Order = {
      id = orderId;
      customerId = caller;
      customerName;
      customerEmail;
      address;
      cartItems;
      totalAmountCents;
      paymentStatus = #pending;
      paymentSessionId = null;
      checkoutTimestamp = Time.now();
    };

    orders.add(orderId, newOrder);
    orderId;
  };

  // Admin Product Management
  public shared ({ caller }) func addProduct(product : Product) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add products");
    };
    products.add(product.id, product);
  };

  public shared ({ caller }) func updateProduct(product : Product) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update products");
    };

    switch (products.get(product.id)) {
      case (null) { Runtime.trap("Cannot update non-existing product") };
      case (?_) {
        products.add(product.id, product);
      };
    };
  };

  public shared ({ caller }) func deleteProduct(productId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete products");
    };
    products.remove(productId);
  };

  // Order and Payment Verification
  public shared ({ caller }) func setOrderPaymentSession(orderId : Text, sessionId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can set payment sessions");
    };

    switch (orders.get(orderId)) {
      case (null) { Runtime.trap("Order not found") };
      case (?order) {
        let updatedOrder = {
          id = order.id;
          customerId = order.customerId;
          customerName = order.customerName;
          customerEmail = order.customerEmail;
          address = order.address;
          cartItems = order.cartItems;
          totalAmountCents = order.totalAmountCents;
          paymentStatus = order.paymentStatus;
          paymentSessionId = ?sessionId;
          checkoutTimestamp = order.checkoutTimestamp;
        };
        orders.add(orderId, updatedOrder);
      };
    };
  };

  public shared ({ caller }) func markOrderAsPaid(orderId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can mark orders as paid");
    };

    switch (orders.get(orderId)) {
      case (null) { Runtime.trap("Order not found") };
      case (?order) {
        let updatedOrder = {
          id = order.id;
          customerId = order.customerId;
          customerName = order.customerName;
          customerEmail = order.customerEmail;
          address = order.address;
          cartItems = order.cartItems;
          totalAmountCents = order.totalAmountCents;
          paymentStatus = #paid;
          paymentSessionId = order.paymentSessionId;
          checkoutTimestamp = order.checkoutTimestamp;
        };
        orders.add(orderId, updatedOrder);
      };
    };
  };

  public query ({ caller }) func getOrder(orderId : Text) : async ?Order {
    switch (orders.get(orderId)) {
      case (null) { null };
      case (?order) {
        // Only allow the customer who placed the order or admins to view it
        if (order.customerId != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only view your own orders");
        };
        ?order;
      };
    };
  };

  public query ({ caller }) func getAllOrders() : async [Order] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all orders");
    };
    orders.values().toArray();
  };

  // Product Recommendations by Collection
  public query ({ caller }) func getRelatedProducts(productId : Text) : async [Product] {
    switch (products.get(productId)) {
      case (null) { [] };
      case (?product) {
        let relatedProducts = products.values().toArray().filter(func(p) { p.collection == product.collection and p.id != product.id });
        relatedProducts;
      };
    };
  };

  // Filter Products by Price Range
  public query ({ caller }) func getProductsByPriceRange(minPriceCents : Nat, maxPriceCents : Nat) : async [Product] {
    let filteredProducts = products.values().toArray().filter(func(p) { p.priceInCents >= minPriceCents and p.priceInCents <= maxPriceCents });
    filteredProducts;
  };

  // Filter Products by Size
  public query ({ caller }) func getProductsBySize(size : Nat) : async [Product] {
    if (size < 8 or size > 12) {
      return [];
    };
    let filteredProducts = products.values().toArray().filter(
      func(p) {
        p.availableSizes.find(func(s) { s == size }) != null
      }
    );
    filteredProducts;
  };

  // Stripe Integration
  var stripeConfiguration : ?Stripe.StripeConfiguration = null;

  public query func isStripeConfigured() : async Bool {
    stripeConfiguration != null;
  };

  public shared ({ caller }) func setStripeConfiguration(config : Stripe.StripeConfiguration) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    stripeConfiguration := ?config;
  };

  func getStripeConfiguration() : Stripe.StripeConfiguration {
    switch (stripeConfiguration) {
      case (null) { Runtime.trap("Stripe needs to be first configured") };
      case (?value) { value };
    };
  };

  public shared ({ caller }) func getStripeSessionStatus(sessionId : Text) : async Stripe.StripeSessionStatus {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can check payment session status");
    };
    await Stripe.getSessionStatus(getStripeConfiguration(), sessionId, transform);
  };

  public shared ({ caller }) func createCheckoutSession(items : [Stripe.ShoppingItem], successUrl : Text, cancelUrl : Text) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create checkout sessions");
    };
    await Stripe.createCheckoutSession(getStripeConfiguration(), caller, items, successUrl, cancelUrl, transform);
  };

  public query ({ caller }) func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  // Update Product Inventory after Sales
  public shared ({ caller }) func updateProductInventoryAfterSale(productId : Text, quantitySold : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update inventory");
    };

    switch (products.get(productId)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) {
        if (product.inventory < quantitySold) {
          Runtime.trap("Insufficient inventory");
        };
        let updatedInventory = product.inventory - quantitySold;
        let updatedProduct = {
          id = product.id;
          name = product.name;
          description = product.description;
          additionalInfo = product.additionalInfo;
          priceInCents = product.priceInCents;
          inventory = updatedInventory;
          availableSizes = product.availableSizes;
          featured = product.featured;
          collection = product.collection;
          images = product.images;
        };
        products.add(productId, updatedProduct);
      };
    };
  };

  // Check Product Availability for a Specific Size
  public query ({ caller }) func isProductAvailableInSize(productId : Text, size : Nat) : async Bool {
    if (size < 8 or size > 12) {
      return false;
    };
    switch (products.get(productId)) {
      case (null) { false };
      case (?product) {
        product.inventory > 0 and product.availableSizes.find(func(s) { s == size }) != null;
      };
    };
  };

  // Filter Products by Multiple Criteria
  public query ({ caller }) func filterProductsByCriteria(
    minPriceCents : ?Nat,
    maxPriceCents : ?Nat,
    size : ?Nat,
    collection : ?Text,
    searchText : ?Text
  ) : async [Product] {
    let filteredProducts = products.values().toArray().filter(
      func(p) {
        var matches = true;

        switch (minPriceCents) {
          case (?minPrice) { matches := matches and p.priceInCents >= minPrice };
          case (null) {};
        };

        switch (maxPriceCents) {
          case (?maxPrice) { matches := matches and p.priceInCents <= maxPrice };
          case (null) {};
        };

        switch (size) {
          case (?s) {
            matches := matches and p.availableSizes.find(func(availSize) { availSize == s }) != null;
          };
          case (null) {};
        };

        switch (collection) {
          case (?c) { matches := matches and p.collection == c };
          case (null) {};
        };

        switch (searchText) {
          case (?search) {
            let lowercaseSearch = search.toLower();
            matches := matches and (
              p.name.toLower().contains(#text lowercaseSearch) or
              p.description.toLower().contains(#text lowercaseSearch)
            );
          };
          case (null) {};
        };

        matches;
      }
    );
    filteredProducts;
  };
};
