import { useState } from "react";
import { cn } from "@/lib/utils";

interface NumericInputProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  decimals?: boolean;
  format?: "currency" | "percent" | "plain";
  className?: string;
}

function formatEs(n: number, format: "currency" | "percent" | "plain") {
  if (format === "currency") {
    return new Intl.NumberFormat("es-ES", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(n);
  }
  if (format === "percent") {
    return n.toLocaleString("es-ES", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }
  return n.toString();
}

export function NumericInput({
  value,
  onChange,
  min,
  max,
  decimals = false,
  format = "plain",
  className,
}: NumericInputProps) {
  const [focused, setFocused] = useState(false);
  const [raw, setRaw] = useState("");

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    setFocused(true);
    // Show raw number without formatting. If 0, show empty so user can type directly
    setRaw(value === 0 ? "" : String(value).replace(".", ","));
    // Select all on focus so typing replaces any existing value
    setTimeout(() => e.target.select(), 0);
  };

  const handleBlur = () => {
    setFocused(false);
    // Parse what the user typed (accept both comma and period as decimal)
    let num = parseFloat(raw.replace(/\./g, "").replace(",", ".")) || 0;
    if (!decimals) num = Math.round(num);
    if (min !== undefined) num = Math.max(min, num);
    if (max !== undefined) num = Math.min(max, num);
    onChange(num);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    // Allow only digits, comma, period
    const cleaned = val.replace(/[^\d,.-]/g, "");
    setRaw(cleaned);

    // Parse for immediate state update so slider stays in sync
    let num = parseFloat(cleaned.replace(/\./g, "").replace(",", ".")) || 0;
    if (!decimals) num = Math.round(num);
    if (min !== undefined) num = Math.max(min, num);
    if (max !== undefined) num = Math.min(max, num);
    onChange(num);
  };

  const displayValue = focused ? raw : formatEs(value, format);

  return (
    <input
      type="text"
      inputMode={decimals ? "decimal" : "numeric"}
      value={displayValue}
      onChange={handleChange}
      onFocus={handleFocus}
      onBlur={handleBlur}
      className={cn(
        "flex rounded-md border border-input bg-background px-2 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
        className
      )}
    />
  );
}
