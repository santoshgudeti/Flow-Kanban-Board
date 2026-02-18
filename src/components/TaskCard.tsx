import React, { memo } from "react";
import { Trash2, GripVertical } from "lucide-react";
import { Task } from "../types";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

interface TaskCardProps {
    task: Task;
    onDelete: (id: string) => void;
}

const STATUS_COLORS: Record<string, string> = {
    todo: "bg-slate-100 text-slate-600",
    inprogress: "bg-amber-100 text-amber-700",
    done: "bg-emerald-100 text-emerald-700",
};

export const TaskCard = memo(function TaskCard({ task, onDelete }: TaskCardProps) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({
        id: task.id,
        data: { type: "Task", task },
    });

    const style = {
        transition,
        transform: CSS.Translate.toString(transform),
    };

    if (isDragging) {
        return (
            <div
                ref={setNodeRef}
                style={style}
                className="h-[108px] rounded-xl border-2 border-dashed border-brand-300 bg-brand-50 opacity-60"
            />
        );
    }

    return (
        <div
            ref={setNodeRef}
            style={style}
            className="group bg-white rounded-xl border border-gray-100 shadow-card hover:shadow-card-hover transition-all duration-200 p-4 cursor-default animate-slide-up"
        >
            <div className="flex items-start gap-2">
                {/* Drag handle */}
                <button
                    {...attributes}
                    {...listeners}
                    className="mt-0.5 p-1 -ml-1 text-gray-300 hover:text-gray-500 cursor-grab active:cursor-grabbing transition-colors rounded flex-shrink-0"
                    aria-label="Drag task"
                >
                    <GripVertical size={15} />
                </button>

                {/* Content */}
                <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-800 text-sm leading-snug truncate">
                        {task.title}
                    </h3>
                    <p className="text-gray-500 text-xs mt-1 leading-relaxed line-clamp-2">
                        {task.description}
                    </p>
                    <p className="text-gray-300 text-[10px] mt-2">
                        {new Date(task.createdAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                        })}
                    </p>
                </div>

                {/* Delete */}
                <button
                    onClick={() => onDelete(task.id)}
                    className="flex-shrink-0 p-1.5 rounded-lg text-gray-300 hover:text-red-500 hover:bg-red-50 transition-all duration-150 opacity-0 group-hover:opacity-100"
                    aria-label="Delete task"
                >
                    <Trash2 size={14} />
                </button>
            </div>
        </div>
    );
});
