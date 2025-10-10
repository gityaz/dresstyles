import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getImagePath(src: string) {
  const basePath = process.env.NODE_ENV === 'production' ? '/dresstyles' : '';
  return src.startsWith('/') ? `${basePath}${src}` : src;
}
