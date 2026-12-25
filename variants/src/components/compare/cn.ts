import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

// clsx で条件付きのクラスをつなぎ、tailwind-merge でぶつかるクラスの片方を消す
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
