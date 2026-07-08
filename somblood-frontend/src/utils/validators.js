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

  // Letters, spaces, apostrophes and hyphens only — catches someone typing
  // digits or symbols into a name field (e.g. "Amina2" or "123").
  lettersOnly: (label) => (value) =>
    value && !/^[A-Za-z\u0600-\u06FF][A-Za-z\u0600-\u06FF '.-]*$/.test(value.trim())
      ? `${label} can only contain letters, must start with a letter, and can't be just numbers`
      : null,

  // Digits, spaces, and the punctuation real phone numbers use (+, -, parentheses).
  // Rejects letters typed into a phone field, still allows international formats.
  phone: (label = "Phone number") => (value) =>
    value && !/^[+]?[\d\s().-]{7,20}$/.test(value.trim())
      ? `${label} must contain only numbers (e.g. +252 6xx xxx xxx)`
      : null,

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
