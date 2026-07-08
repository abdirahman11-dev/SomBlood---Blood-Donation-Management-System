// Mirrors the @NotBlank / @Email / @Size / @Positive / @Past etc. rules
// enforced server-side, so the person gets an inline, focused error
// instead of waiting on a round-trip to the API.

export const rules = {
  required: (label) => (value) =>
    value === undefined || value === null || String(value).trim() === "" ? `${label} is required` : null,

  email: (label = "Email") => (value) =>
    value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? `${label} must be a valid email` : null,

  minLength: (n, label) => (value) =>
    value && value.length < n ? `${label} must be at least ${n} characters` : null,

  integer: (label) => (value) =>
    value !== "" && value !== undefined && !/^-?\d+$/.test(String(value)) ? `${label} must be a whole number` : null,

  positiveInteger: (label) => (value) =>
    value !== "" && value !== undefined && (!/^\d+$/.test(String(value)) || Number(value) <= 0)
      ? `${label} must be a positive number`
      : null,

  pastDate: (label) => (value) => (value && new Date(value) > new Date() ? `${label} must be in the past` : null),
};

/**
 * Runs a set of {field: [validatorFns]} against a values object.
 * Returns { errors: {field: message}, firstInvalidField: string|null }
 */
export function validate(values, schema) {
  const errors = {};
  let firstInvalidField = null;

  for (const field of Object.keys(schema)) {
    for (const check of schema[field]) {
      const message = check(values[field]);
      if (message) {
        errors[field] = message;
        if (!firstInvalidField) firstInvalidField = field;
        break;
      }
    }
  }

  return { errors, firstInvalidField };
}
