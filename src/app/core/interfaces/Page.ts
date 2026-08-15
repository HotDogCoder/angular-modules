import { Product } from "src/app/features/products/interfaces/Product";
import { Pageable } from "./Pageable";
import { Sort } from "./Sort";

export interface Page{
    content: any,
    pageable: Pageable;
    last: boolean;
    totalPages: number;
    totalElements: number;
    size: number;
    number: number;
    sort: Sort;
    first: boolean;
    numberOfElements: number;
    empty: boolean;
}

export interface ProductPage{
    results: Product[],

    currentPage: number;
    pageCount: number;
    pageSize: number;
    rowCount: number;
}