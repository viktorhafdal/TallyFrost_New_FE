export function FormatToEuString(date: Date | string) {
    const d = typeof date === 'string' ? new Date(date) : date
    return d.toLocaleDateString('en-GB')
}

export function FormatToIsoString(date: Date | string) {
    const d = typeof date === 'string' ? new Date(date) : date
    return d.toISOString()
}