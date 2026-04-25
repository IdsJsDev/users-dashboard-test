import { Button, SelectField } from "@/components/ui";
import { PAGE_SIZES } from "../../utils/constants";
import styles from "./pagination.module.css";

type PaginationProps = {
  page: number;
  pageSize: number;
  totalPages: number;
  isFetching: boolean;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
};

const PAGE_SIZE_OPTIONS = PAGE_SIZES.map((size) => ({
  label: String(size),
  value: size,
}));

export function Pagination({
  page,
  pageSize,
  totalPages,
  isFetching,
  onPageChange,
  onPageSizeChange,
}: PaginationProps) {
  return (
    <div className={styles.pagination}>
      <SelectField
        label="Rows"
        value={pageSize}
        options={PAGE_SIZE_OPTIONS}
        size="compact"
        onChange={onPageSizeChange}
      />
      <div className={styles.pageControls}>
        <Button
          onClick={() => onPageChange(Math.max(1, page - 1))}
          disabled={page === 1 || isFetching}
        >
          Previous
        </Button>
        <span className={styles.pageSummary}>
          Page {page} of {totalPages}
        </span>
        <Button
          onClick={() => onPageChange(Math.min(totalPages, page + 1))}
          disabled={page === totalPages || isFetching}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
