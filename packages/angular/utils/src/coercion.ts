export function coerceBooleanAttribute(value: unknown): boolean {
  return value != null && `${value}` !== 'false';
}
