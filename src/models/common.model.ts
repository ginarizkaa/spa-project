export interface ColumnConfig {
  name: string
  textAlign?: TextAlign
  sortable?: boolean
  type?: DataType
}

export interface SortState {
  column?: string
  direction?: SortDirection
}

export type SortDirection = 'asc' | 'desc'
export type TextAlign = 'left' | 'center' | 'right'
export type DataType = 'string' | 'number' | 'date' | 'boolean'
