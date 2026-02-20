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
export interface Product {
    id: ProductId;
    name: string;
    description: string;
    image?: ExternalBlob;
    price: bigint;
}
export type ProductId = bigint;
export interface backendInterface {
    createProduct(name: string, description: string, price: bigint, image: ExternalBlob | null): Promise<ProductId>;
    deleteProduct(id: ProductId): Promise<void>;
    getProduct(id: ProductId): Promise<Product>;
    listProducts(): Promise<Array<Product>>;
    updateProduct(id: ProductId, name: string, description: string, price: bigint, image: ExternalBlob | null): Promise<void>;
}
