export type Nullable<T> = T | null;

export type Maybe<T> = T | undefined;

export type ID = string;

export interface SelectOption<T = string> {
  label: string;
  value: T;
  disabled?: boolean;
}

export type AsyncStatus = 'idle' | 'loading' | 'success' | 'error';
