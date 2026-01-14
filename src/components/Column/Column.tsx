import { Box, Typography } from "@mui/material";
import TaskCard from "../TaskCard/TaskCard";
import type { ColumnProps } from "./Column.types";

const Column = ({ title, tasks }: ColumnProps) => {
  return (
    <Box sx={{ width: 300, bgcolor: "background.paper", p: 2, borderRadius: 2, boxShadow: "0 4px 12px rgba(205,180,220,0.25)" }}>
      <Typography variant="h6" sx={{ mb: 2, color: "secondary.main", fontWeight: 700 }}>
        {title}
      </Typography>

      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </Box>
  );
};

export default Column;
