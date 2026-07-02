import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import styles from "./Input.module.css";

type FieldProps = {
  label: string;
  hint?: string;
  children: ReactNode;
  className?: string;
};

export function Field({ label, hint, children, className }: FieldProps) {
  return (
    <label className={[styles.field, className].filter(Boolean).join(" ")}>
      <span className={styles.label}>
        {label}
        {hint && <span className={styles.hint}> {hint}</span>}
      </span>
      {children}
    </label>
  );
}

type ControlProps = { className?: string };

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement> & ControlProps) {
  return <input className={[styles.control, className].filter(Boolean).join(" ")} {...props} />;
}

export function Textarea({
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & ControlProps) {
  return (
    <textarea
      className={[styles.control, styles.textarea, className].filter(Boolean).join(" ")}
      {...props}
    />
  );
}

export function Select({ className, children, ...props }: SelectHTMLAttributes<HTMLSelectElement> & ControlProps) {
  return (
    <select
      className={[styles.control, styles.select, className].filter(Boolean).join(" ")}
      {...props}
    >
      {children}
    </select>
  );
}
