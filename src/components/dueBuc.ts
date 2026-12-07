import type { DueBucket } from "./types";
import { differenceInCalendarDays, parseISO } from "date-fns";

export function getDueBucket(dueDate?: string): DueBucket | undefined {
    if (!dueDate) return

    const process1 = parseISO(dueDate)
    const process2 = differenceInCalendarDays(process1, Date())

    console.log(process2)
    if (process2 === 0) return "today"
    if (process2 <= 0) return "overdue"
    else return "later"
}