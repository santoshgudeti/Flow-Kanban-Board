import React, { memo, useState, useRef, useEffect } from "react";
import { Trash2, GripVertical, Edit2, Check, X } from "lucide-react";
import { Task } from "../types";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

interface TaskCardProps {
    task: Task;
    onDelete: (id: string) => void;
    onUpdate: (id: string, title: string, description: string) => void;
}

export const TaskCard = memo(function TaskCard({ task, onDelete, onUpdate }: TaskCardProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [editTitle, setEditTitle] = useState(task.title);
    const [editDesc, setEditDesc] = useState(task.description);

    const titleRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (isEditing) {
            setTimeout(() => titleRef.current?.focus(), 50);
        } else {
            setEditTitle(task.title);
            setEditDesc(task.description);
        }
    }, [isEditing, task]);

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
        disabled: isEditing,
    });

    const style = {
        transition,
        transform: CSS.Translate.toString(transform),
    };

    const handleSave = () => {
        if (editTitle.trim() && editDesc.trim()) {
            onUpdate(task.id, editTitle.trim(), editDesc.trim());
            setIsEditing(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && e.ctrlKey) handleSave();
        if (e.key === "Escape") setIsEditing(false);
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

    if (isEditing) {
        return (
            <div
                ref={setNodeRef}
                style={style}
                className="bg-white rounded-xl border-2 border-brand-400 shadow-md p-4 animate-scale-in"
                onKeyDown={handleKeyDown}
            >
                <div className="flex flex-col gap-2">
                    <input
                        ref={titleRef}
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className="text-sm font-semibold text-gray-800 bg-gray-50 border border-gray-200 rounded px-2 py-1 outline-none focus:border-brand-400"
                        placeholder="Task title"
                    />
                    <textarea
                        value={editDesc}
                        onChange={(e) => setEditDesc(e.target.value)}
                        className="text-xs text-gray-600 bg-gray-50 border border-gray-200 rounded px-2 py-1 outline-none focus:border-brand-400 resize-none"
                        placeholder="Description"
                        rows={3}
                    />
                    <div className="flex items-center justify-end gap-2 mt-1">
                        <button
                            onClick={() => setIsEditing(false)}
                            className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded transition-colors"
                        >
                            <X size={14} />
                        </button>
                        <button
                            onClick={handleSave}
                            className="p-1 text-emerald-500 hover:text-emerald-700 hover:bg-emerald-50 rounded transition-colors"
                        >
                            <Check size={14} />
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div
            ref={setNodeRef}
            style={style}
            className="group bg-white rounded-xl border border-gray-100 shadow-card hover:shadow-card-hover transition-all duration-200 p-4 animate-slide-up"
        >
            <div className="flex items-start gap-2">
                <button
                    {...attributes}
                    {...listeners}
                    className="mt-0.5 p-1 -ml-1 text-gray-300 hover:text-gray-500 cursor-grab active:cursor-grabbing transition-colors rounded flex-shrink-0"
                    aria-label="Drag task"
                >
                    <GripVertical size={15} />
                </button>

                <div
                    className="flex-1 min-w-0 cursor-text group-hover:bg-gray-50/50 rounded-lg -m-1 p-1 transition-colors"
                    onClick={() => setIsEditing(true)}
                    title="Click to edit"
                >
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

                <div className="flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                    <button
                        onClick={() => setIsEditing(true)}
                        className="p-1.5 rounded-lg text-gray-300 hover:text-brand-500 hover:bg-brand-50 transition-colors"
                        aria-label="Edit task"
                    >
                        <Edit2 size={14} />
                    </button>
                    <button
                        onClick={() => onDelete(task.id)}
                        className="p-1.5 rounded-lg text-gray-300 hover:text-red-500 hover:bg-red-50 transition-colors"
                        aria-label="Delete task"
                    >
                        <Trash2 size={14} />
                    </button>
                </div>
            </div>
        </div>
    );
});
