import * as React from 'react';
export interface TableColumn<Row = any> { key: string; label: React.ReactNode; align?: 'left' | 'right'; render?: (row: Row) => React.ReactNode }
export interface TableProps<Row = any> extends React.HTMLAttributes<HTMLDivElement> {
  columns: TableColumn<Row>[];
  rows: Row[];
  /** Field used as the row key. Default "id". */
  rowKey?: string;
  selectedKey?: string | number;
  onRowClick?: (row: Row) => void;
}
export function Table(props: TableProps): JSX.Element;
