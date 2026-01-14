import axios from "axios";

export type TodoAPI = {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
};

export const fetchTasks = async (): Promise<TodoAPI[]> => {
  const response = await axios.get<TodoAPI[]>("https://jsonplaceholder.typicode.com/todos");
  return response.data;
};
