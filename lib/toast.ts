"use client";

export type ToastTone = "success" | "info" | "error";
export interface ToastItem { id: number; tone: ToastTone; message: string; title?: string; duration?: number }
export interface ToastOptions { title?: string; duration?: number }

export const TOAST_EVENT = "wxr-toast";
let nextId = 1;

/** Shows a notification in the top-right corner. Safe to call from any client code. */
export function toast(message: string, tone: ToastTone = "success", options: ToastOptions = {}) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<ToastItem>(TOAST_EVENT, { detail: { id: nextId++, tone, message, ...options } }));
}
