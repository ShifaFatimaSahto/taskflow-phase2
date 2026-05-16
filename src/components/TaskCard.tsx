import type { Task } from "../types/task";
import { useNavigate } from "react-router-dom";

type Props = {
  task: Task;
  onDelete: (id: number) => void;
  onEdit: (task: Task) => void;
};

function TaskCard({ task, onDelete, onEdit }: Props) {
  const navigate = useNavigate();

  return (
    <div className="card">

      <h3>{task.title}</h3>

      <p>{task.description}</p>

      <p>Status: {task.status}</p>

      <p>Priority: {task.priority}</p>

      <p>Created: {task.createdAt}</p>

      {task.dueDate && <p>Due: {task.dueDate}</p>}

      <button
        className="btn"
        onClick={() => onDelete(task.id)}
      >
        Delete
      </button>

      <button
        className="btn btn-edit"
        onClick={() => {
          onEdit(task);
          navigate("/create");
        }}
      >
        Edit
      </button>

    </div>
  );
}

export default TaskCard;