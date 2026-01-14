import { Routes, Route } from "react-router";
import Header from "./components/Header/Header";
import BoardPage from "./pages/BoardPage/BoardPage";
import CreateTaskPage from "./pages/CreateTaskPage/CreateTaskPage";
import TaskPage from "./pages/TaskPage/TaskPage";

const App = () => {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<BoardPage />} />
        <Route path="/create" element={<CreateTaskPage />} />
        <Route path="/tasks/:id" element={<TaskPage />} />
      </Routes>
    </>
  );
};

export default App;
