import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { Link } from "react-router";

const Header = () => {
  return (
    <AppBar position="static" color="primary" elevation={0}>
      <Toolbar>
        <Box sx={{ flexGrow: 1, display: "flex", alignItems: "center", gap: 1 }}>
          <Box component="span" sx={{ fontSize: 20 }}>💖</Box>
          <Typography variant="h6" sx={{ fontWeight: 700, color: "text.primary" }}>
            Доска задач
          </Typography>
        </Box>

        <Button color="secondary" component={Link} to="/">
          Задачи
        </Button>

        <Button color="secondary" component={Link} to="/create">
          Создать
        </Button>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
