let counter = 0;

export function uniqueId(prefix = 'aspect'): string {
  return `${prefix}-${++counter}`;
}
