import "./Tasks.css";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";

import TaskCard from "../../components/TaskCard/TaskCard";
import TaskModal from "../../components/TaskModal/TaskModal";
import SearchBar from "../../components/SearchBar/SearchBar";
import FilterBar from "../../components/FilterBar/FilterBar";

import {
  addTask,
  updateTask,
  deleteTask,
} from "../../redux/slices/taskSlice";

import toast from "react-hot-toast";

const Tasks = () => {
  const dispatch = useDispatch();

  const tasks = useSelector((state) => state.tasks.tasks);

  const [openModal, setOpenModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const [search, setSearch] = useState("");
  const [priority, setPriority] = useState("");
  const [status, setStatus] = useState("");

  const filteredTasks = tasks.filter((task) => {
    return (
      task.title.toLowerCase().includes(search.toLowerCase()) &&
      (priority ? task.priority === priority : true) &&
      (status ? task.status === status : true)
    );
  });

  const handleSave = (task) => {
    if (editingTask) {
      dispatch(updateTask(task));
      toast.success("Task updated");
    } else {
      dispatch(addTask(task));
      toast.success("Task added");
    }

    setEditingTask(null);
    setOpenModal(false);
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setOpenModal(true);
  };

  const handleDelete = (id) => {
    dispatch(deleteTask(id));
    toast.success("Task deleted");
  };

  return (
    <div className="tasks-page">

      <div className="tasks-header">

        <h1>Tasks</h1>

        <button
          className="add-btn"
          onClick={() => {
            setEditingTask(null);
            setOpenModal(true);
          }}
        >
          + Add Task
        </button>

      </div>

      <SearchBar
        value={search}
        onChange={setSearch}
      />

      <FilterBar
        priority={priority}
        status={status}
        onPriorityChange={setPriority}
        onStatusChange={setStatus}
      />

      <div className="tasks-grid">

        {filteredTasks.length === 0 ? (
          <div className="empty-state">
            <h2>📋</h2>
            <h3>No Tasks Found</h3>
            <p>Create your first task to get started.</p>
          </div>
        ) : (
          filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={handleEdit}
              onDelete={() => handleDelete(task.id)}
            />
          ))
        )}

      </div>

      <TaskModal
        open={openModal}
        onClose={() => {
          setOpenModal(false);
          setEditingTask(null);
        }}
        editingTask={editingTask}
        onSave={handleSave}
      />

    </div>
  );
};

export default Tasks;