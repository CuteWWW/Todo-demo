import type { Task } from "./App";

type TaskListProps = {
  tasks: Task[];
  emptyMessage: string;
  onDeleteTask: (id: number) => void;
  onToggleTask: (id: number) => void;
  isDisabled: boolean;
};

function TaskList({
  tasks,
  emptyMessage,
  onDeleteTask,
  onToggleTask,
  isDisabled,
}: TaskListProps) {
  if (tasks.length === 0) {
    return <p className="empty-state">{emptyMessage}</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <li className={`task-item ${task.done ? "task-item-done" : ""}`} key={task.id}>
          <div className="task-main">
            <span className={`task-text ${task.done ? "task-text-done" : ""}`}>
              {task.text}
            </span>
            <span className={`task-status ${task.done ? "status-done" : "status-todo"}`}>
              {task.done ? "已完成" : "未完成"}
            </span>
          </div>

          <div className="task-actions">
            <button
              className="toggle-button"
              onClick={() => onToggleTask(task.id)}
              type="button"
              disabled={isDisabled}
            >
              {task.done ? "改回未完成" : "标记完成"}
            </button>
            <button
              className="delete-button"
              onClick={() => onDeleteTask(task.id)}
              type="button"
              disabled={isDisabled}
            >
              删除
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;
