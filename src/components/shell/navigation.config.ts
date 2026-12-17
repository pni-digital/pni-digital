import type { RouteId } from "../../i18n/routes";

export const mainNavigation = [
    "home",
    "consultancy",
    "solutions",
    "cases",
    "about",
] as const satisfies readonly RouteId[];