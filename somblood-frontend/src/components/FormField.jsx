import { forwardRef } from "react";

const FormField = forwardRef(function FormField(
  { label, error, children, hint },
  ref
) {
  return (
    <div>
      {label && <label className="label">{label}</label>}
      <div ref={ref}>{children}</div>
      {error ? (
        <p className="mt-1.5 text-xs font-medium text-pulse-600">{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-ink-400">{hint}</p>
      ) : null}
    </div>
  );
});

export default FormField;

// Small helper so inputs can flip to an error ring without touching the base .input class
export const inputClass = (hasError) =>
  `input ${hasError ? "border-pulse-400 ring-2 ring-pulse-100" : ""}`;
