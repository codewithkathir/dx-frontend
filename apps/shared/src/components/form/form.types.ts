export type FieldStatus = "default" | "success" | "error";

export interface BaseFieldProps {
  id: string;
  value: string;
  placeholder?: string;
  helperText?: string;
  validate?: (value: string) => boolean;
  errorMessage?: string;
}
