/**
 * Minimal className combiner — joins truthy class strings.
 * Kept dependency-free for the fase 1 wireframe foundation.
 */
export function cn(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Ends a sentence after a value that may already end in a period
 * ("MTB Bouw B.V." → no second dot).
 */
export function zinEinde(value: string): string {
  return value.endsWith(".") ? value : `${value}.`;
}
