// src/app/models/paginator.model.ts
export interface Paginator {
  currentPage: number;
  itemsPerPage: number;
  totalItems: number;
  totalPages: number;
  data: any[];
}