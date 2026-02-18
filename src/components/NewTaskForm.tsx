import React, { useState, useRef, useEffect } from "react";
import { Plus, X, AlertCircle } from "lucide-react";
import { Task } from "../types";

interface NewTaskFormProps {
    onSubmit: (task: Omit<Task, "id" | "createdAt" | "status">) => void;
}

export function NewTaskForm({ onSubmit }: NewTaskFormProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [errors, setErrors] = useState<{ title?: string; description?: string }>({});
    const titleRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (isOpen) {
            const t = setTimeout(() => titleRef.current?.focus(), 80);
            return () => clearTimeout(t);
        }
    }, [isOpen]);

    const close = () => {
        setIsOpen(false);
        setTitle("");
        setDescription("");
        setErrors({});
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newErrors: typeof errors = {};
        if (!title.trim()) newErrors.title = "Title is required";
        if (!description.trim()) newErrors.description = "Description is required";

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        onSubmit({ title: title.trim(), description: description.trim() });
        close();
    };

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-sm font-semibold rounded-xl transition-all duration-150 shadow-sm"
            >
                <Plus size={17} strokeWidth={2.5} />
                New Task
            </button>

            {isOpen && (
                /* Full-screen overlay */
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center"
                    style={{ padding: "16px" }}
                >
                    {/* Backdrop */}
                    <div
                        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                        onClick={close}
                    />

                    {/* Modal card — centered, never clipped */}
                    <div
                        className="relative z-10 w-full bg-white rounded-2xl overflow-hidden"
                        style={{
                            maxWidth: "440px",
                            boxShadow: "0 24px 64px rgba(0,0,0,0.22)",
                        }}
                        onKeyDown={(e) => e.key === "Escape" && close()}
                    >
                        {/* Modal header */}
                        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
                            <div>
                                <h2 className="text-base font-bold text-gray-900">Create New Task</h2>
                                <p className="text-xs text-gray-400 mt-0.5">Will be added to "To Do"</p>
                            </div>
                            <button
                                onClick={close}
                                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-all"
                            >
                                <X size={17} />
                            </button>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
                            {/* Title */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                    Title <span className="text-red-400">*</span>
                                </label>
                                <input
                                    ref={titleRef}
                                    type="text"
                                    value={title}
                                    onChange={(e) => {
                                        setTitle(e.target.value);
                                        if (errors.title) setErrors((p) => ({ ...p, title: undefined }));
                                    }}
                                    placeholder="e.g. Design the landing page"
                                    className={`w-full px-4 py-2.5 text-sm rounded-xl border outline-none transition-all duration-150 ${errors.title
                                            ? "border-red-300 bg-red-50 focus:ring-2 focus:ring-red-200"
                                            : "border-gray-200 bg-gray-50 focus:bg-white focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                                        }`}
                                />
                                {errors.title && (
                                    <p className="flex items-center gap-1 mt-1.5 text-xs text-red-500">
                                        <AlertCircle size={11} /> {errors.title}
                                    </p>
                                )}
                            </div>

                            {/* Description */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                    Description <span className="text-red-400">*</span>
                                </label>
                                <textarea
                                    value={description}
                                    onChange={(e) => {
                                        setDescription(e.target.value);
                                        if (errors.description) setErrors((p) => ({ ...p, description: undefined }));
                                    }}
                                    placeholder="Describe what needs to be done..."
                                    rows={3}
                                    className={`w-full px-4 py-2.5 text-sm rounded-xl border resize-none outline-none transition-all duration-150 ${errors.description
                                            ? "border-red-300 bg-red-50 focus:ring-2 focus:ring-red-200"
                                            : "border-gray-200 bg-gray-50 focus:bg-white focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                                        }`}
                                />
                                {errors.description && (
                                    <p className="flex items-center gap-1 mt-1.5 text-xs text-red-500">
                                        <AlertCircle size={11} /> {errors.description}
                                    </p>
                                )}
                            </div>

                            {/* Actions */}
                            <div className="flex gap-3 pt-1">
                                <button
                                    type="button"
                                    onClick={close}
                                    className="flex-1 px-4 py-2.5 text-sm font-medium text-gray-600 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 px-4 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 active:scale-95 rounded-xl transition-all"
                                >
                                    Create Task
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}
