export function CalculateDaysTillExpiryDate(date: Date | string) {
    const targetDate = typeof date === 'string' ? new Date(date) : date
    const today = new Date();

    const midnightTarget = new Date
        (
            targetDate.getFullYear(),
            targetDate.getMonth(),
            targetDate.getDate()
        );

    const midnightToday = new Date
        (
            today.getFullYear(),
            today.getMonth(),
            today.getDate()
        );

    const diffInMs =
        midnightTarget.getTime() -
        midnightToday.getTime();
    const msPerDay = 24 * 60 * 60 * 1000;

    return Math.ceil(diffInMs / msPerDay);
}