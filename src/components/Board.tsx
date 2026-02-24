import React, { useCallback, useState } from "react";
import {
    DndContext,
    DragEndEvent,
    DragOverEvent,
    DragOverlay,
    DragStartEvent,
    PointerSensor,
    useSensor,
    useSensors,
    closestCorners,
} from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import { createPortal } from "react-dom";
import { Column } from "./Column";
import { TaskCard } from "./TaskCard";
import { NewTaskForm } from "./NewTaskForm";
import { ColumnType, Task } from "../types";
import { useBoard } from "../hooks/useBoard";
import { Kanban } from "lucide-react";

const COLUMNS: { id: ColumnType; title: string }[] = [
    { id: "todo", title: "To Do" },
    { id: "inprogress", title: "In Progress" },
    { id: "done", title: "Done" },
];

export function Board() {
    const [tasks, dispatch] = useBoard();
    const [activeTask, setActiveTask] = useState<Task | null>(null);

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: { distance: 5 },
        })
    );

    const onDragStart = useCallback((event: DragStartEvent) => {
        if (event.active.data.current?.type === "Task") {
            setActiveTask(event.active.data.current.task);
        }
    }, []);

    const onDragOver = useCallback(
        (event: DragOverEvent) => {
            const { active, over } = event;
            if (!over) return;

            const activeId = active.id as string;
            const overId = over.id as string;
            if (activeId === overId) return;

            const isActiveTask = active.data.current?.type === "Task";
            const isOverTask = over.data.current?.type === "Task";
            const isOverColumn = over.data.current?.type === "Column";

            if (!isActiveTask) return;

            if (isOverTask) {
                const activeTask = tasks.find((t) => t.id === activeId);
                const overTask = tasks.find((t) => t.id === overId);
                if (!activeTask || !overTask) return;

                const activeIndex = tasks.findIndex((t) => t.id === activeId);
                const overIndex = tasks.findIndex((t) => t.id === overId);

                if (activeTask.status !== overTask.status) {
                    const updated = tasks.map((t) =>
                        t.id === activeId ? { ...t, status: overTask.status } : t
                    );
                    dispatch({ type: "REORDER_TASKS", payload: arrayMove(updated, activeIndex, overIndex - 1) });
                } else {
                    dispatch({ type: "REORDER_TASKS", payload: arrayMove(tasks, activeIndex, overIndex) });
                }
            }

            if (isOverColumn) {
                const activeTask = tasks.find((t) => t.id === activeId);
                const overColumn = overId as ColumnType;
                if (!activeTask || activeTask.status === overColumn) return;

                dispatch({
                    type: "REORDER_TASKS",
                    payload: tasks.map((t) =>
                        t.id === activeId ? { ...t, status: overColumn } : t
                    ),
                });
            }
        },
        [tasks, dispatch]
    );

    const onDragEnd = useCallback(
        (event: DragEndEvent) => {
            setActiveTask(null);
            const { active, over } = event;
            if (!over) return;

            const activeId = active.id as string;
            const overId = over.id as string;
            if (activeId === overId) return;

            const isOverTask = over.data.current?.type === "Task";
            if (!isOverTask) return;

            const activeIndex = tasks.findIndex((t) => t.id === activeId);
            const overIndex = tasks.findIndex((t) => t.id === overId);
            if (activeIndex !== overIndex) {
                dispatch({ type: "REORDER_TASKS", payload: arrayMove(tasks, activeIndex, overIndex) });
            }
        },
        [tasks, dispatch]
    );

    const handleAddTask = useCallback(
        (taskData: Omit<Task, "id" | "createdAt" | "status">) => {
            const newTask: Task = {
                ...taskData,
                id: crypto.randomUUID(),
                createdAt: Date.now(),
                status: "todo",
            };
            dispatch({ type: "ADD_TASK", payload: newTask });
        },
        [dispatch]
    );

    const handleUpdateTask = useCallback(
        (id: string, title: string, description: string) => {
            dispatch({ type: "UPDATE_TASK", payload: { id, title, description } });
        },
        [dispatch]
    );

    const handleDeleteTask = useCallback(
        (id: string) => {
            dispatch({ type: "DELETE_TASK", payload: id });
        },
        [dispatch]
    );

    const totalTasks = tasks.length;
    const doneTasks = tasks.filter((t) => t.status === "done").length;

    return (
        <div className="min-h-screen bg-[#f4f5f7] flex flex-col">
            {/* Header */}
            <header className="bg-white border-b border-gray-200 shadow-sm">
                <div className="px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center">
                            <Kanban size={18} className="text-white" />
                        </div>
                        <div>
                            <h1 className="text-lg font-bold text-gray-900 leading-none">Flow</h1>
                            <p className="text-xs text-gray-400 mt-0.5">Kanban Board</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        {totalTasks > 0 && (
                            <div className="hidden sm:flex items-center gap-2 text-xs text-gray-500">
                                <span className="font-semibold text-gray-700">{doneTasks}/{totalTasks}</span>
                                tasks done
                                <div className="w-20 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                                        style={{ width: `${totalTasks ? (doneTasks / totalTasks) * 100 : 0}%` }}
                                    />
                                </div>
                            </div>
                        )}
                        <NewTaskForm onSubmit={handleAddTask} />
                    </div>
                </div>
            </header>

            {/* Board */}
            <main className="flex-1 p-6 overflow-x-auto">
                <DndContext
                    sensors={sensors}
                    collisionDetection={closestCorners}
                    onDragStart={onDragStart}
                    onDragOver={onDragOver}
                    onDragEnd={onDragEnd}
                >
                    {/* Three equal columns side by side */}
                    <div className="flex gap-5 min-w-[720px] h-full">
                        {COLUMNS.map((col) => (
                            <div key={col.id} className="flex-1">
                                <Column
                                    id={col.id}
                                    title={col.title}
                                    tasks={tasks.filter((t) => t.status === col.id)}
                                    onDeleteTask={handleDeleteTask}
                                    onUpdateTask={handleUpdateTask}
                                />
                            </div>
                        ))}
                    </div>

                    {createPortal(
                        <DragOverlay dropAnimation={{ duration: 150, easing: "ease" }}>
                            {activeTask ? (
                                <div className="rotate-1 scale-105 opacity-95 shadow-xl">
                                    <TaskCard task={activeTask} onDelete={() => { }} onUpdate={() => { }} />
                                </div>
                            ) : null}
                        </DragOverlay>,
                        document.body
                    )}
                </DndContext>
            </main>
        </div>
    );
}