import { AlertStatus } from "@app/ui/Alert/Alert.types";
import type { ReactNode } from "react";

export interface IToastItem {
  id: number;
  status: AlertStatus;
  title: string;
  description?: ReactNode;
}

let toasts: IToastItem[] = [];
let id = 0;

const listeners = new Set<() => void>();
const emit = () => listeners.forEach((listener) => listener());

export const toastStore = {
  subscribe: (listener: () => void) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  getSnapshot: () => toasts,
};

const add = (status: AlertStatus, title: string, description?: ReactNode) => {
  toasts = [...toasts, { id: ++id, status, title, description }];
  emit();
};

export const toast = {
  success: (title: string, description?: ReactNode) => add(AlertStatus.SUCCESS, title, description),
  error: (title: string, description?: ReactNode) => add(AlertStatus.ERROR, title, description),
  warning: (title: string, description?: ReactNode) => add(AlertStatus.WARNING, title, description),
  info: (title: string, description?: ReactNode) => add(AlertStatus.INFO, title, description),
  dismiss: (id: number) => {
    toasts = toasts.filter((toast) => toast.id !== id);
    emit();
  },
  dismissAll: () => {
    toasts = [];
    emit();
  },
};
