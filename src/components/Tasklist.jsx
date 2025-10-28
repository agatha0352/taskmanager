import React, { useEffect, useState } from "react";
import api from "../services/api";

function TaskList({ refresh }) {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetchTasks();
  }, [refresh]);

  const fetchTasks = async () => {
    const { data } = await api.get("/");
    setTasks(data);
  };

  const deleteTask = async (id) => {
    await api.delete(`/${id}`);
    fetchTasks();
  };

  const toggleStatus = async (task) => {
    await api.put(`/${task._id}`, {
      status: task.status === "Pending" ? "Completed" : "Pending",
    });
    fetchTasks();
  };

  return (
    <div>
      <h4>Task List</h4>
      <table className="table">
        <thead>
          <tr>
            <th>Title</th><th>Description</th><th>Status</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((t) => (
            <tr key={t._id}>
              <td>{t.title}</td>
              <td>{t.description}</td>
              <td>{t.status}</td>
              <td>
                <button
                  className="btn btn-sm btn-success me-2"
                  onClick={() => toggleStatus(t)}
                >
                  Toggle
                </button>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => deleteTask(t._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TaskList;
