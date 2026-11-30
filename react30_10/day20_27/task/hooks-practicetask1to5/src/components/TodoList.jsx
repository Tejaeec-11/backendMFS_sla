import React, { useEffect, useRef, useState } from "react";

const TodoList = () => {
  const taskRef = useRef(null);

  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const taskName = taskRef.current.value.trim();
    if (!taskName) return;

    if (editId) {
      setTasks(tasks.map((task) => task.id === editId ? { ...task, name: taskName } : task));
      setEditId(null);
    } else {
      setTasks([...tasks, { id: Date.now(), name: taskName, completed: false }]);
    }

    taskRef.current.value = "";
    taskRef.current.focus();
  };

  const handleEdit = (task) => {
    taskRef.current.value = task.name;
    setEditId(task.id);
    taskRef.current.focus();
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
    if (editId === id) {
      setEditId(null);
      taskRef.current.value = "";
    }
  };

  const handleStatus = (id) => {
    setTasks(tasks.map((task) => task.id === id ? { ...task, completed: !task.completed } : task));
  };

  const completedCount = tasks.filter((task) => task.completed).length;
  const pendingCount = tasks.length - completedCount;

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Todo List</h1>

      <form onSubmit={handleSubmit} className="flex gap-2 mb-5">
        <input ref={taskRef} placeholder="Enter a task" required className="border p-2 rounded flex-1" />
        <button className="bg-blue-600 text-white px-4 rounded">{editId ? "Update" : "Add Task"}</button>
      </form>

      <div className="flex flex-wrap gap-4 font-semibold mb-4">
        <p>Total: {tasks.length}</p>
        <p>Completed: {completedCount}</p>
        <p>Pending: {pendingCount}</p>
      </div>

      <div className="space-y-3">
        {tasks.map((task) => (
          <div key={task.id} className="border rounded p-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <input type="checkbox" checked={task.completed} onChange={() => handleStatus(task.id)} />
              <span className={task.completed ? "line-through text-gray-500" : ""}>{task.name}</span>
              <span className="text-sm text-gray-500">{task.completed ? "Completed" : "Pending"}</span>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => handleEdit(task)} className="bg-yellow-500 text-white px-3 py-1 rounded">Edit</button>
              <button type="button" onClick={() => handleDelete(task.id)} className="bg-red-600 text-white px-3 py-1 rounded">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TodoList;
