/** Shared look for text inputs, selects and textareas. 16px text stops iOS zooming on focus. */
export function fieldClass(invalid?: boolean) {
  return [
    "block w-full min-h-[52px] appearance-none rounded-md border bg-white px-4 py-3 text-base text-ink outline-none transition-colors placeholder:text-ink-soft/80 focus:ring-2",
    invalid
      ? "border-rose focus:border-rose focus:ring-rose/25"
      : "border-ink/30 hover:border-ink/60 focus:border-leaf focus:ring-leaf/20",
  ].join(" ");
}

export const labelClass = "mb-2 block text-[0.9375rem] font-semibold text-ink";
export const errorClass = "mt-2 text-sm font-medium text-rose";
