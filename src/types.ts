export type ColumnType = "todo" | "inprogress" | "done";

export interface Task {
    id: string;
    title: string;
    description: string;
    status: ColumnType;
    createdAt: number;
}

export type BoardState = Task[];

export type Action =
    | { type: "ADD_TASK"; payload: Task }
    | { type: "MOVE_TASK"; payload: { id: string; status: ColumnType } }
    | { type: "DELETE_TASK"; payload: string }
    | { type: "INITIALIZE"; payload: Task[] }
    | { type: "REORDER_TASKS"; payload: Task[] }
    | { type: "UPDATE_TASK"; payload: { id: string; title: string; description: string } };
