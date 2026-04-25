import { SearchField, SelectField } from "@/components/ui";
import type { SortKey, SortOrder } from "@/features/users-dashboard/model/user";
import { ORDER_OPTIONS, SORT_OPTIONS } from "../../utils/constants";
import styles from "./directory-toolbar.module.css";

type DirectoryToolbarProps = {
  search: string;
  sortBy: SortKey;
  order: SortOrder;
  onSearchChange: (value: string) => void;
  onSortChange: (value: SortKey) => void;
  onOrderChange: (value: SortOrder) => void;
};

export function DirectoryToolbar({
  search,
  sortBy,
  order,
  onSearchChange,
  onSortChange,
  onOrderChange,
}: DirectoryToolbarProps) {
  return (
    <div className={styles.toolbar}>
      <div className={styles.searchBox}>
        <SearchField
          label="Search"
          value={search}
          placeholder="Name, username or email"
          onChange={onSearchChange}
        />
      </div>

      <SelectField
        label="Sort by"
        value={sortBy}
        options={SORT_OPTIONS}
        onChange={onSortChange}
      />

      <SelectField
        label="Order"
        value={order}
        options={ORDER_OPTIONS}
        onChange={onOrderChange}
      />
    </div>
  );
}
