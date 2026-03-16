import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Tea {
    id: bigint;
    name: string;
    description: string;
    imageUrl: string;
    category: string;
}
export interface backendInterface {
    getAllTeas(): Promise<Array<Tea>>;
}
