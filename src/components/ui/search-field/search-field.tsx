import { Button } from "../button";
import styles from "./search-field.module.css";

type SearchFieldProps = {
  label: string;
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
};

export function SearchField({
  label,
  value,
  placeholder,
  onChange,
}: SearchFieldProps) {
  return (
    <label className={styles.field}>
      <span>{label}</span>
      <span className={styles.inputWrap}>
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
        />
        {value ? (
          <Button
            aria-label="Clear search"
            className={styles.clearButton}
            size="icon"
            variant="ghost"
            onClick={() => onChange("")}
          >
            <span aria-hidden="true">×</span>
          </Button>
        ) : null}
      </span>
    </label>
  );
}
