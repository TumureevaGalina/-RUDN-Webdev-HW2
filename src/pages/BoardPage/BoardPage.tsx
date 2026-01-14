import { Box } from "@mui/material";
import Column from "../../components/Column/Column";
import { useTasks } from "../../hooks/useTasks";
import type { Task } from "../../types/Task";

const BoardPage = () => {
  const { data } = useTasks();
  const tasks = (data ?? []) as Task[];

  const todo = tasks.filter((task) => task.status === 0);
  const inProgress = tasks.filter((task) => task.status === 1);
  const done = tasks.filter((task) => task.status === 2);

  return (
    <Box sx={{ display: "flex", gap: 4, p: 4, bgcolor: "background.default", minHeight: "calc(100vh - 64px)" }}>
      <Column title="К выполнению" tasks={todo} />
      <Column title="В работе" tasks={inProgress} />
      <Column title="Выполнено" tasks={done} />
    </Box>
  );
};

export default BoardPage;
