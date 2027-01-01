//math for the analytics portion

import type { PunchRecord } from "./db";

export function parseUtc(utc: string): Date {
    return new Date(utc.replace(" ", "T") + "Z");
}

//local day 2026-12-31
export function dayKey(date: Date): string {
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${date.getFullYear()}-${month}-${day}`;
}

export function countByDay(punches: PunchRecord[]):
Map<string, number> {
    const days = new Map<string, number>();
    for (const punch of punches) {
        const key = dayKey(parseUtc(punch.punchedAt));
        days.set(key, (days.get(key) ?? 0) + 1);
    }
    return days;
}

export function currentStreak(days: Map<string, number>): number {
    const day = new Date();
    if (!days.has(dayKey(day))) day.setDate(day.getDate() - 1);
    let streak = 0;
    while (days.has(dayKey(day))) {
        streak++;
        day.setDate(day.getDate() - 1);
    }
    return streak;
}

export function finishedCards(punches: PunchRecord[], goal: number): number {
    const latest = punches.at(-1)?.cardNumber;
    if (!latest) return 0;
    const onLatest = punches.filter((p) => p.cardNumber === latest).length;
    return latest - 1 + (onLatest >= goal ? 1 : 0);
}

export function daysInYear(year: number): Date[] {
    const days: Date[] = [];
    const day = new Date(year, 0, 1);
    while (day.getFullYear() === year) {
        days.push(new Date(day));
        day.setDate(day.getDate() + 1);
    }
    return days;
}