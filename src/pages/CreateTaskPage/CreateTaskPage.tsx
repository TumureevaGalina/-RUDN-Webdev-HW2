import { Box, TextField, Button } from "@mui/material";
import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import type { Task } from "../../types/Task";
import { setStoredTasks } from "../../utils/tasksStorage";

const CreateTaskPage = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const createTask = () => {
    queryClient.setQueryData<Task[]>(["tasks"], (old) => {
      const newTask: Task = {
        id: Date.now(),
        title,
        description,
        createdAt: new Date(),
        status: 0,
      };

      const updated = old ? [...old, newTask] : [newTask];

      try {
        setStoredTasks(updated);
      } catch (err) {
        console.error("Failed to persist tasks", err);
      }

      return updated;
    });

    navigate("/");
  };

  return (
    <Box sx={{ p: 4, display: "flex", flexDirection: "column", gap: 2, maxWidth: 600 }}>
      <TextField
        label="Название"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        variant="outlined"
        fullWidth
        sx={{ bgcolor: "background.paper", borderRadius: 1 }}
      />

      <TextField
        label="Описание"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        variant="outlined"
        fullWidth
        sx={{ bgcolor: "background.paper", borderRadius: 1 }}
      />

      <Button color="secondary" size="large" onClick={createTask} sx={{ alignSelf: "flex-start" }}>
        Создать
      </Button>
    </Box>
  );
};

export default CreateTaskPage;
