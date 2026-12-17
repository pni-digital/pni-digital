import { cva, type VariantProps } from "class-variance-authority";

export const headingStyles = cva(
    "font-heading text-text-primary",
    {
        variants: {
            size: {
                display: "text-display",
                h1: "text-h1",
                h2: "text-h2",
                h3: "text-h3",
                h4: "text-h4",
            },
            align: {
                start: "text-start",
                center: "text-center",
                end: "text-end",
            },
        },
        defaultVariants: {
            align: "start",
        },
    },
);

export type HeadingVariants = VariantProps<typeof headingStyles>;