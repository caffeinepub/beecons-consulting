import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface UserProfile {
    name: string;
    email: string;
}
export interface TransformationOutput {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface Order {
    id: string;
    customerName: string;
    paymentStatus: Variant_pending_paid;
    paymentSessionId?: string;
    cartItems: Array<CartItem>;
    totalAmountCents: bigint;
    checkoutTimestamp: bigint;
    address: string;
    customerId: Principal;
    customerEmail: string;
}
export interface http_header {
    value: string;
    name: string;
}
export interface http_request_result {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface ShoppingItem {
    productName: string;
    currency: string;
    quantity: bigint;
    priceInCents: bigint;
    productDescription: string;
}
export interface TransformationInput {
    context: Uint8Array;
    response: http_request_result;
}
export type StripeSessionStatus = {
    __kind__: "completed";
    completed: {
        userPrincipal?: string;
        response: string;
    };
} | {
    __kind__: "failed";
    failed: {
        error: string;
    };
};
export interface StripeConfiguration {
    allowedCountries: Array<string>;
    secretKey: string;
}
export interface CartItem {
    size: bigint;
    productId: string;
    quantity: bigint;
}
export interface Product {
    id: string;
    additionalInfo: string;
    featured: boolean;
    collection: string;
    inventory: bigint;
    name: string;
    description: string;
    availableSizes: Array<bigint>;
    priceInCents: bigint;
    images: Array<ExternalBlob>;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export enum Variant_pending_paid {
    pending = "pending",
    paid = "paid"
}
export interface backendInterface {
    addProduct(product: Product): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    calculateCartTotal(cartItems: Array<CartItem>): Promise<bigint>;
    createCheckoutSession(items: Array<ShoppingItem>, successUrl: string, cancelUrl: string): Promise<string>;
    deleteProduct(productId: string): Promise<void>;
    filterProductsByCriteria(minPriceCents: bigint | null, maxPriceCents: bigint | null, size: bigint | null, collection: string | null, searchText: string | null): Promise<Array<Product>>;
    getAllOrders(): Promise<Array<Order>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getFeaturedProducts(): Promise<Array<Product>>;
    getOrder(orderId: string): Promise<Order | null>;
    getProduct(productId: string): Promise<Product>;
    getProducts(): Promise<Array<Product>>;
    getProductsByCollection(collection: string): Promise<Array<Product>>;
    getProductsByPriceRange(minPriceCents: bigint, maxPriceCents: bigint): Promise<Array<Product>>;
    getProductsBySize(size: bigint): Promise<Array<Product>>;
    getRelatedProducts(productId: string): Promise<Array<Product>>;
    getStripeSessionStatus(sessionId: string): Promise<StripeSessionStatus>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    isProductAvailableInSize(productId: string, size: bigint): Promise<boolean>;
    isStripeConfigured(): Promise<boolean>;
    markOrderAsPaid(orderId: string): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    searchProducts(searchText: string): Promise<Array<Product>>;
    setOrderPaymentSession(orderId: string, sessionId: string): Promise<void>;
    setStripeConfiguration(config: StripeConfiguration): Promise<void>;
    submitOrder(customerName: string, customerEmail: string, address: string, cartItems: Array<CartItem>): Promise<string>;
    transform(input: TransformationInput): Promise<TransformationOutput>;
    updateProduct(product: Product): Promise<void>;
    updateProductInventoryAfterSale(productId: string, quantitySold: bigint): Promise<void>;
}
