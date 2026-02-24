import React, { useMemo, memo } from "react";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { useDroppable } from "@dnd-kit/core";
import { ColumnType, Task } from "../types";
import { TaskCard } from "./TaskCard";
import { ClipboardList, Loader2, CheckCircle2 } from "lucide-react";

interface ColumnProps {
    id: ColumnType;
    title: string;
    tasks: Task[];
    onDeleteTask: (id: string) => void;
    onUpdateTask: (id: string, title: string, description: string) => void;
}

const COLUMN_CONFIG: Record<ColumnType, {
    icon: React.ReactNode;
    dotColor: string;
    badgeBg: string;
    badgeText: string;
    emptyHint: string;
}> = {
    todo: {
        icon: <ClipboardList size={20} className="text-slate-400" />,
        dotColor: "bg-slate-400",
        badgeBg: "bg-slate-100",
        badgeText: "text-slate-600",
        emptyHint: "Click \"New Task\" to add your first task.",
    },
    inprogress: {
        icon: <Loader2 size={20} className="text-amber-400" />,
        dotColor: "bg-amber-400",
        badgeBg: "bg-amber-100",
        badgeText: "text-amber-700",
        emptyHint: "Drag tasks here when you start working.",
    },
    done: {
        icon: <CheckCircle2 size={20} className="text-emerald-400" />,
        dotColor: "bg-emerald-400",
        badgeBg: "bg-emerald-100",
        badgeText: "text-emerald-700",
        emptyHint: "Completed tasks will appear here.",
    },
};

export const Column = memo(function Column({ id, title, tasks, onDeleteTask, onUpdateTask }: ColumnProps) {
    const taskIds = useMemo(() => tasks.map((t) => t.id), [tasks]);
    const config = COLUMN_CONFIG[id];

    const { setNodeRef, isOver } = useDroppable({
        id,
        data: { type: "Column", column: id },
    });

    return (
        <div className="flex flex-col h-full">
            {/* Column Header */}
            <div className="flex items-center gap-2 mb-3">
                <span className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${config.dotColor}`} />
                <span className="font-semibold text-gray-700 text-sm">{title}</span>
                <span className={`ml-auto text-xs font-bold px-2.5 py-0.5 rounded-full ${config.badgeBg} ${config.badgeText}`}>
                    {tasks.length}
                </span>
            </div>

            {/* Drop Zone */}
            <div
                ref={setNodeRef}
                className={`flex-1 rounded-2xl p-3 flex flex-col gap-2.5 transition-colors duration-150 min-h-[500px] ${isOver
                    ? "bg-blue-50 border-2 border-dashed border-blue-300"
                    : "bg-white border-2 border-transparent"
                    }`}
                style={{ boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}
            >
                <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
                    {tasks.map((task) => (
                        <TaskCard key={task.id} task={task} onDelete={onDeleteTask} onUpdate={onUpdateTask} />
                    ))}

                    {tasks.length === 0 && (
                        <div className="flex-1 flex flex-col items-center justify-center py-16 text-center">
                            <div className="mb-3 opacity-40">{config.icon}</div>
                            <p className="text-sm text-gray-400 font-medium">No tasks in this column</p>
                            <p className="text-xs text-gray-300 mt-1 max-w-[160px] leading-relaxed">
                                {config.emptyHint}
                            </p>
                        </div>
                    )}
                </SortableContext>
            </div>
        </div>
    );
});
