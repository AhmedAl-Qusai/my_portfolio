import { clsx, type ClassValue } from "clsx";
import { Locale } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function getDir(locale: Locale) {
  return locale === "ar" ? "rtl" : "ltr";
}
