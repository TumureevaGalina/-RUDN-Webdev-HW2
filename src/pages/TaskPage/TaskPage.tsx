import { Box, Typography, Button } from "@mui/material";
import { useParams, useNavigate } from "react-router";
import { useQueryClient } from "@tanstack/react-query";
import type { Task } from "../../types/Task";
import { setStoredTasks } from "../../utils/tasksStorage";

const TaskPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const tasks = queryClient.getQueryData<Task[]>(["tasks"]);
  const task = tasks?.find((taskItem) => taskItem.id === Number(id));

  if (!task) {
    return <Typography>Задача не найдена</Typography>;
  }

  const changeStatus = (status: 0 | 1 | 2) => {
    queryClient.setQueryData<Task[]>(["tasks"], (old) => {
      const updated = old?.map((taskItem) =>
        taskItem.id === task.id ? { ...taskItem, status } : taskItem
      );
      if (updated) setStoredTasks(updated);
      return updated;
    });
  };

  const deleteTask = () => {
    queryClient.setQueryData<Task[]>(["tasks"], (old) => {
      const updated = old?.filter((taskItem) => taskItem.id !== task.id);
      if (updated) setStoredTasks(updated);
      return updated;
    });

    navigate("/");
  };

  return (
    <Box sx={{ p: 4 }}>
      <Box sx={{ bgcolor: "background.paper", p: 3, borderRadius: 2, mb: 2 }}>
        <Typography sx={{ mb: 1 }}>ID: {task.id}</Typography>
        <Typography sx={{ mb: 1 }}>Название: {task.title}</Typography>
        <Typography sx={{ mb: 1 }}>Описание: {task.description}</Typography>
        <Typography sx={{ mb: 1 }}>Дата: {task.createdAt.toString()}</Typography>
        <Typography sx={{ mb: 1 }}>Статус: {task.status}</Typography>
      </Box>

      <Box sx={{ mt: 2, display: "flex", gap: 1 }}>
        <Button color="secondary" onClick={() => changeStatus(0)}>
          К выполнению
        </Button>
        <Button color="secondary" onClick={() => changeStatus(1)}>
          В работе
        </Button>
        <Button color="secondary" onClick={() => changeStatus(2)}>
          Выполнено
        </Button>
        <Button color="error" onClick={deleteTask}>
          Удалить
        </Button>
      </Box>
    </Box>
  );
};

export default TaskPage;
