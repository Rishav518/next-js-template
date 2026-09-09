export type Nullable<T> = T | null;
export type Maybe<T> = T | undefined;
export type ID = string;

/** Make every key optional, recursively. */
export type DeepPartial<T> = T extends object
  ? { [K in keyof T]?: DeepPartial<T[K]> }
  : T;

export interface SelectOption<T = string> {
  label: string;
  value: T;
  disabled?: boolean;
}

export type AsyncStatus = 'idle' | 'loading' | 'success' | 'error';

export interface PaginationParams {
  page?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
