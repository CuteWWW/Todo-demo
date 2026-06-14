import { useEffect, useState } from "react";
import "./App.css";
import TaskList from "./TaskList";
import {
  createTask,
  deleteTaskById,
  getTasks,
  toggleTaskById,
} from "./fakeTasksApi";

export type Task = {
  id: number;
  text: string;
  done: boolean;
};

type FilterStatus = "all" | "active" | "done";

function App() {
  const [input, setInput] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<FilterStatus>("all");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function loadTasks() {
      try {
        setError("");
        setIsLoading(true);

        const data = await getTasks();

        if (!ignore) {
          setTasks(data);
        }
      } catch (loadError) {
        if (!ignore) {
          setError(loadError instanceof Error ? loadError.message : "加载任务失败");
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    loadTasks();

    return () => {
      ignore = true;
    };
  }, []);

  async function addTask() {
    const trimmedInput = input.trim();

    if (!trimmedInput) return;

    try {
      setError("");
      setIsSaving(true);

      const newTask = await createTask(trimmedInput);
      setTasks((currentTasks) => [...currentTasks, newTask]);
      setInput("");
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "新增任务失败");
    } finally {
      setIsSaving(false);
    }
  }

  async function deleteTask(idToDelete: number) {
    try {
      setError("");
      setIsSaving(true);

      await deleteTaskById(idToDelete);
      setTasks((currentTasks) =>
        currentTasks.filter((task) => task.id !== idToDelete),
      );
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "删除任务失败");
    } finally {
      setIsSaving(false);
    }
  }

  async function toggleTask(idToToggle: number) {
    try {
      setError("");
      setIsSaving(true);

      const updatedTask = await toggleTaskById(idToToggle);

      setTasks((currentTasks) =>
        currentTasks.map((task) =>
          task.id === idToToggle ? updatedTask : task,
        ),
      );
    } catch (toggleError) {
      setError(toggleError instanceof Error ? toggleError.message : "更新任务失败");
    } finally {
      setIsSaving(false);
    }
  }

  const completedCount = tasks.filter((task) => task.done).length;
  const activeCount = tasks.length - completedCount;

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") {
      return !task.done;
    }

    if (filter === "done") {
      return task.done;
    }

    return true;
  });

  const emptyMessage =
    tasks.length === 0 ? "还没有任务，先添加一项吧。" : "当前筛选下没有任务。";

  return (
    <main className="app">
      <div className="todo-card">
        <h1>Todo Demo</h1>
        <p className="intro">
          现在这个页面开始模拟真实请求流程：先加载任务，再通过异步请求新增、删除和切换状态。
        </p>

        <div className="form-row">
          <input
            className="task-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="输入任务内容"
            disabled={isLoading || isSaving}
          />
          <button
            className="add-button"
            onClick={addTask}
            type="button"
            disabled={isLoading || isSaving}
          >
            {isSaving ? "提交中..." : "添加"}
          </button>
        </div>

        {error ? <p className="message error-message">{error}</p> : null}
        {isLoading ? <p className="message loading-message">任务加载中...</p> : null}

        <p className="summary">
          一共 {tasks.length} 项，未完成 {activeCount} 项，已完成 {completedCount} 项
        </p>

        <div className="filter-row">
          <button
            className={`filter-button ${filter === "all" ? "filter-button-active" : ""}`}
            onClick={() => setFilter("all")}
            type="button"
            disabled={isLoading}
          >
            全部
          </button>
          <button
            className={`filter-button ${filter === "active" ? "filter-button-active" : ""}`}
            onClick={() => setFilter("active")}
            type="button"
            disabled={isLoading}
          >
            未完成
          </button>
          <button
            className={`filter-button ${filter === "done" ? "filter-button-active" : ""}`}
            onClick={() => setFilter("done")}
            type="button"
            disabled={isLoading}
          >
            已完成
          </button>
        </div>

        <TaskList
          tasks={filteredTasks}
          emptyMessage={emptyMessage}
          onDeleteTask={deleteTask}
          onToggleTask={toggleTask}
          isDisabled={isLoading || isSaving}
        />
      </div>
    </main>
  );
}

export default App;
