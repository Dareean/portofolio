/** cn helper expected by Lightswind/shadcn registry components (@/lib/utils). */
export function cn(...inputs: Array<string | false | null | undefined>): string {
  return inputs.filter(Boolean).join(" ");
}
