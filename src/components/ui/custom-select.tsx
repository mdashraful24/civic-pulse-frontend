"use client";

import { Select as SelectPrimitive } from "@base-ui/react/select";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/format";
import { mergeAriaDescribedBy, useFieldControl } from "./field";

const controlClasses =
  "w-full rounded-xl border border-line bg-surface text-base text-ink shadow-sm outline-none transition placeholder:text-stone-400 focus:border-brand focus:ring-4 focus:ring-brand/10 disabled:cursor-not-allowed disabled:bg-stone-50 disabled:text-stone-500 sm:text-sm";

const optionClasses =
  "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm font-semibold text-stone-600 transition data-[highlighted]:bg-ink/5 data-[highlighted]:text-ink data-[selected]:bg-brand-soft data-[selected]:text-brand";

export type SelectOption<T extends string> = {
  value: T | "";
  label: string;
};

export function CustomSelect<T extends string>({
  label,
  value,
  onChange,
  options,
  placeholder,
  className,
  disabled,
  ariaLabel,
}: {
  label?: string;
  value: T | "";
  onChange: (value: T | "") => void;
  options: readonly SelectOption<T>[];
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  ariaLabel?: string;
}) {
  const field = useFieldControl();
  const current = options.find((o) => o.value === value);
  const display = current ? current.label : (placeholder ?? "Select");

  return (
    <div className={cn("relative", className)}>
      <SelectPrimitive.Root
        value={value as string | null}
        disabled={disabled}
        onValueChange={(nextValue) => {
          onChange((nextValue ?? "") as T | "");
        }}
      >
        <SelectPrimitive.Trigger
          id={field?.id}
          aria-label={ariaLabel ?? label ?? field?.label}
          aria-describedby={mergeAriaDescribedBy(field?.describedBy)}
          aria-invalid={field?.invalid ? true : undefined}
          className={cn(
            controlClasses,
            "group flex h-11 items-center justify-between gap-2 px-3.5 pr-9 text-left focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500 data-[popup-open]:border-emerald-500 data-[popup-open]:ring-2 data-[popup-open]:ring-emerald-500",
            disabled && "cursor-not-allowed",
          )}
        >
          <span
            className={cn(
              !current && !placeholder && !value ? "text-stone-400" : "",
            ) + "text-[1rem]"}
          >
            {display}
          </span>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-500 transition-transform group-data-[popup-open]:rotate-180" />
        </SelectPrimitive.Trigger>
        <SelectPrimitive.Portal>
          <SelectPrimitive.Positioner
            alignItemWithTrigger={false}
            side="bottom"
            sideOffset={8}
            collisionPadding={{ top: 80, right: 12, bottom: 12, left: 12 }}
            className="isolate z-[60]"
          >
            <SelectPrimitive.Popup className="w-(--anchor-width) max-h-[min(18rem,var(--available-height))] overflow-hidden rounded-xl border border-line bg-surface p-1 shadow-xl shadow-black/10 data-[side=bottom]:slide-in-from-top-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95">
              <SelectPrimitive.List className="flex max-h-[min(18rem,var(--available-height))] flex-col gap-0.5 overflow-y-auto focus:outline-none">
                {placeholder !== undefined ? (
                  <SelectPrimitive.Item value="" className={optionClasses}>
                    <SelectPrimitive.ItemText className="flex-1">
                      {placeholder}
                    </SelectPrimitive.ItemText>
                    <SelectPrimitive.ItemIndicator className="flex h-3.5 w-3.5 items-center justify-center">
                      <Check className="h-3.5 w-3.5" />
                    </SelectPrimitive.ItemIndicator>
                  </SelectPrimitive.Item>
                ) : null}
                {options.map((option) => (
                  <SelectPrimitive.Item
                    key={option.value}
                    value={option.value}
                    className={optionClasses}
                  >
                    <SelectPrimitive.ItemText className="flex-1">
                      {option.label}
                    </SelectPrimitive.ItemText>
                    <SelectPrimitive.ItemIndicator className="flex h-3.5 w-3.5 items-center justify-center">
                      <Check className="h-3.5 w-3.5" />
                    </SelectPrimitive.ItemIndicator>
                  </SelectPrimitive.Item>
                ))}
              </SelectPrimitive.List>
            </SelectPrimitive.Popup>
          </SelectPrimitive.Positioner>
        </SelectPrimitive.Portal>
      </SelectPrimitive.Root>
    </div>
  );
}
