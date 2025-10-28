import React, { useState } from "react";
import TaskForm from "./components/Taskform";
import TaskList from "./components/Tasklist";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [refresh, setRefresh] = useState(false);
  const triggerRefresh = () => setRefresh(!refresh);

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Task Manager</h2>
      <TaskForm onTaskAdded={triggerRefresh} />
      <TaskList refresh={refresh} />
    </div>
  );
}

export default App;
