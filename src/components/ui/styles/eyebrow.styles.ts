import { cva, type VariantProps } from "class-variance-authority";

export const eyebrowStyles = cva(
    [
        "flex items-center gap-3",
        "font-mono text-eyebrow uppercase",
        "text-text-secondary",
    ],
    {
        variants: {
            align: {
                start: "justify-start text-start",
                center: "justify-center text-center",
                end: "justify-end text-end",
            },
        },
        defaultVariants: {
            align: "start",
        },
    },
);

export type EyebrowVariants = VariantProps<typeof eyebrowStyles>;