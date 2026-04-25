import styles from "./select-field.module.css";

type SelectOption<TValue extends string | number> = {
  label: string;
  value: TValue;
};

type SelectFieldProps<TValue extends string | number> = {
  label: string;
  value: TValue;
  options: ReadonlyArray<SelectOption<TValue>>;
  onChange: (value: TValue) => void;
  size?: "default" | "compact";
};

export function SelectField<TValue extends string | number>({
  label,
  value,
  options,
  onChange,
  size = "default",
}: SelectFieldProps<TValue>) {
  return (
    <label className={`${styles.field} ${styles[size]}`}>
      <span>{label}</span>
      <select
        value={value}
        onChange={(event) => {
          const option = options.find(
            (item) => String(item.value) === event.target.value,
          );

          if (option) {
            onChange(option.value);
          }
        }}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
