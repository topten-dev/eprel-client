/**
 * Paginated response envelope returned by the EPREL search API.
 * Kept as a TypeScript generic — OpenAPI does not support generics.
 */
export interface Page<T> {
  data: T[];
  /** Number of items in this page. */
  count: number;
  /** Total number of matching items. */
  total: number;
  /** Zero-based current page index. */
  page: number;
  /** Total number of pages. */
  pageCount: number;
}

/**
 * Base search/filter parameters shared by all product categories.
 * Used as a constraint in BaseResource — kept in TypeScript for that reason.
 */
export interface BaseSearchParams {
  size?: number;
  page?: number;
  sort?: string;
  order?: 'ASC' | 'DESC';
  onMarket?: boolean;
}
