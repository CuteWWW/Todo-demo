import type { Task } from "./App";

let tasksStore: Task[] = [
  { id: 1, text: "学 fetch", done: true },
  { id: 2, text: "理解 async / await", done: false },
  { id: 3, text: "把 Todo 改成假接口版", done: false },
];

const NETWORK_DELAY = 600;

function wait(ms: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

export async function getTasks() {
  await wait(NETWORK_DELAY);
  return [...tasksStore];
}

export async function createTask(text: string) {
  await wait(NETWORK_DELAY);

  const newTask: Task = {
    id: Date.now(),
    text,
    done: false,
  };

  tasksStore = [...tasksStore, newTask];
  return newTask;
}

export async function deleteTaskById(id: number) {
  await wait(NETWORK_DELAY);
  tasksStore = tasksStore.filter((task) => task.id !== id);
}

export async function toggleTaskById(id: number) {
  await wait(NETWORK_DELAY);

  let updatedTask: Task | undefined;

  tasksStore = tasksStore.map((task) => {
    if (task.id !== id) {
      return task;
    }

    updatedTask = { ...task, done: !task.done };
    return updatedTask;
  });

  if (!updatedTask) {
    throw new Error("Task not found");
  }

  return updatedTask;
}
