import { useQuery } from "@tanstack/react-query";
import { fetchTasks } from "../api/tasksApi";
import type { Task } from "../types/Task";
import type { TodoAPI } from "../api/tasksApi";
import { getStoredTasks, setStoredTasks } from "../utils/tasksStorage";

export const useTasks = () => {
  return useQuery<Task[]>({
    queryKey: ["tasks"],
    queryFn: async () => {
      const stored = getStoredTasks();
      if (stored) return stored;

      const data = await fetchTasks();

      const mapped: Task[] = data.map((item: TodoAPI) => ({
        id: item.id,
        title: item.title,
        description: "",
        createdAt: new Date(),
        status: (item.completed ? 2 : 0) as 0 | 1 | 2,
      }));

      setStoredTasks(mapped);
      return mapped;
    },
  });
};
