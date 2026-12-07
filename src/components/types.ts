export type ListProps = {
        id: number
        check: boolean
        title: string
        dueDate?: string
        tagIds: number[]
     }
export type Tags = {
        id: number
        title: string
        color: string
     }
export type DueTextProps = {
    date?: string
}
export type DueBucket = "later" | "today" | "overdue"