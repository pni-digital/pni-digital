import { cva, type VariantProps } from "class-variance-authority";

export const actionStyles = cva(
    [
        "inline-flex items-center justify-center gap-2",
        "rounded-sm border border-transparent",
        "font-sans font-medium leading-none",
        "cursor-pointer select-none",
        "transition-colors",
        "duration-(--pni-duration-normal)",
        "ease-standard",
        "focus-visible:outline-2",
        "focus-visible:outline-offset-4",
        "focus-visible:outline-brand",
        "disabled:cursor-not-allowed",
        "disabled:opacity-50",
        "motion-reduce:transition-none",
    ],
    {
        variants: {
            variant: {
                primary: [
                    "bg-brand text-white",
                    "enabled:hover:bg-brand/90",
                    "any-link:hover:bg-brand/90",
                ],
                secondary: [
                    "border-brand text-brand bg-transparent",
                    "enabled:hover:bg-surface-subtle",
                    "any-link:hover:bg-surface-subtle",
                ],
                ghost: [
                    "text-brand bg-transparent",
                    "enabled:hover:bg-surface-subtle",
                    "any-link:hover:bg-surface-subtle",
                ],
            },
            size: {
                sm: "min-h-9 px-4 py-2 text-caption",
                md: "min-h-11 px-6 py-3 text-body",
                lg: "min-h-14 px-8 py-4 text-body-lg",
            },
            fullWidth: {
                true: "w-full",
                false: "w-auto",
            },
        },
        defaultVariants: {
            variant: "primary",
            size: "md",
            fullWidth: false,
        },
    },
);

export type ActionVariants = VariantProps<typeof actionStyles>;