export type ClassValue = string | number | boolean | null | undefined;

/**
 * Joins truthy class names into a single space-delimited string.
 */
export function cn(...inputs: ClassValue[]): string {
  return inputs.filter((value): value is string | number => Boolean(value) && typeof value !== "boolean").join(" ");
}

