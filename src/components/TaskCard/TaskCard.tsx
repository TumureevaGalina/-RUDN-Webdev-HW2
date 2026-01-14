import { Card, CardContent, Typography, Button } from "@mui/material";
import { Link } from "react-router";
import type { TaskCardProps } from "./TaskCard.types";

const TaskCard = ({ task }: TaskCardProps) => {
  return (
    <Card sx={{ mb: 2, bgcolor: "#fff", border: "1px solid #ffd6e7" }}>
      <CardContent sx={{ display: "flex", gap: 2, alignItems: "center" }}>
        <Button size="small" color="secondary" component={Link} to={`/tasks/${task.id}`} sx={{ minWidth: 40 }}>
          {task.id}
        </Button>
        <Typography sx={{ fontWeight: 600 }}>{task.title}</Typography>
      </CardContent>
    </Card>
  );
};

export default TaskCard;
