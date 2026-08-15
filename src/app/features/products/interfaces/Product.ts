export interface Product {
    id: number;
    description: string;
    category: string;
    stock: number;
    sucursal: string;
    brutoVent: number;
    impuestoVent: number;
}

export interface ProductRequest {
    id: number;
    descriptionProduct: string;
    categoryId: string;
    stock: number;
    sucursalId: number;
    brutoVent: number;
    merchantId: number;
}

export interface ProductResponse {
    success: boolean;
    status: number;
    message: string;
}