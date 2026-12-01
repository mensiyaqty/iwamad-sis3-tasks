import React, { createContext, useContext, useState } from "react";
import { INITIAL_TASKS, Task } from "../data/tasks";

type TasksContextValue = {
  tasks: Task[];
  addTask: (title: string, notes?: string) => void;
  deleteTask: (id: number) => void;
};

const TasksContext = createContext<TasksContextValue | null>(null);

export function TasksProvider({ children }: { children: React.ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);

  const addTask = (title: string, notes?: string) => {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    const nextId = tasks.length > 0 ? Math.max(...tasks.map((item) => item.id)) + 1 : 1;
    const trimmedNotes = notes?.trim();

    const newTask: Task = {
      id: nextId,
      title: trimmedTitle,
      notes: trimmedNotes ? trimmedNotes : undefined,
      completed: false,
    };

    setTasks((prev) => [newTask, ...prev]);
  };

  const deleteTask = (id: number) => {
    setTasks((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <TasksContext.Provider value={{ tasks, addTask, deleteTask }}>
      {children}
    </TasksContext.Provider>
  );
}

export function useTasks(): TasksContextValue {
  const context = useContext(TasksContext);
  if (!context) {
    throw new Error("useTasks must be used within a TasksProvider");
  }
  return context;
}