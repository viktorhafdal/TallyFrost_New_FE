import { useToast } from 'primevue'

let toastInstance: ReturnType<typeof useToast> | null = null

export function initToastInstance() {
    toastInstance = useToast()
}

function displayToast(
    severity: 'error' | 'secondary' | 'info' | 'success' | 'warn' | 'contrast',
    summary: string,
    detail?: string
) {
    if (!toastInstance) {
        initToastInstance()
    }

    toastInstance!.add({
        severity,
        summary,
        detail,
        life: 3000,
    })
}

export const toastService = {
    error: (title: string, description?: string) =>
        displayToast('error', title, description),
    secondary: (title: string, description?: string) =>
        displayToast('secondary', title, description),
    info: (title: string, description?: string) =>
        displayToast('info', title, description),
    success: (title: string, description?: string) =>
        displayToast('success', title, description),
    warning: (title: string, description?: string) =>
        displayToast('warn', title, description),
    contrast: (title: string, description?: string) =>
        displayToast('contrast', title, description),
}