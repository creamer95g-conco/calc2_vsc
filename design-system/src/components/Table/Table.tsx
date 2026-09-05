import { ReactNode } from "react";
import styles from "./Table.module.css";
import { Checkbox } from "../Checkbox";
import { Icon } from "../Icon";

export type SortDirection = "asc" | "desc";

export interface SortState {
  key: string;
  direction: SortDirection;
}

export interface TableColumn<T> {
  key: string;
  header: string;
  render: (row: T) => ReactNode;
  width?: string;
  sortable?: boolean;
}

export interface TableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  rowKey: (row: T) => string;
  sort?: SortState;
  onSortChange?: (sort: SortState) => void;
  selectable?: boolean;
  selectedKeys?: string[];
  onSelectionChange?: (keys: string[]) => void;
}

export function Table<T>({
  columns,
  data,
  rowKey,
  sort,
  onSortChange,
  selectable = false,
  selectedKeys = [],
  onSelectionChange,
}: TableProps<T>) {
  const allKeys = data.map(rowKey);
  const allSelected = selectable && allKeys.length > 0 && allKeys.every((k) => selectedKeys.includes(k));
  const someSelected = selectable && selectedKeys.length > 0 && !allSelected;

  const toggleAll = () => {
    if (!onSelectionChange) return;
    onSelectionChange(allSelected ? [] : allKeys);
  };

  const toggleRow = (key: string) => {
    if (!onSelectionChange) return;
    onSelectionChange(
      selectedKeys.includes(key) ? selectedKeys.filter((k) => k !== key) : [...selectedKeys, key]
    );
  };

  const handleSort = (col: TableColumn<T>) => {
    if (!col.sortable || !onSortChange) return;
    const direction: SortDirection =
      sort?.key === col.key && sort.direction === "asc" ? "desc" : "asc";
    onSortChange({ key: col.key, direction });
  };

  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            {selectable && (
              <th className={styles.checkboxCell}>
                <Checkbox
                  checked={allSelected}
                  indeterminate={someSelected}
                  onChange={toggleAll}
                  aria-label="전체 선택"
                />
              </th>
            )}
            {columns.map((col) => (
              <th key={col.key} style={{ width: col.width }}>
                {col.sortable ? (
                  <button type="button" className={styles.sortButton} onClick={() => handleSort(col)}>
                    {col.header}
                    <Icon
                      name={sort?.key === col.key && sort.direction === "desc" ? "arrow_downward" : "arrow_upward"}
                      size={14}
                      color={sort?.key === col.key ? "currentColor" : "var(--ccs-black-alpha-20)"}
                    />
                  </button>
                ) : (
                  col.header
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => {
            const key = rowKey(row);
            return (
              <tr key={key}>
                {selectable && (
                  <td className={styles.checkboxCell}>
                    <Checkbox
                      checked={selectedKeys.includes(key)}
                      onChange={() => toggleRow(key)}
                      aria-label="행 선택"
                    />
                  </td>
                )}
                {columns.map((col) => (
                  <td key={col.key}>{col.render(row)}</td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
