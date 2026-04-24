import { format, parseISO, isValid } from "date-fns";

export const formatDate = (value?: string) =>
  value
    ? (() => {
        const d = isValid(parseISO(value)) ? parseISO(value) : new Date(value);
        return isValid(d) ? format(d, "yyyy-MM-dd") : "—";
      })()
    : "—";
