import { allTasks, type ITask } from "~/data";

export const useTasks = () => {
  const tasks = useState<ITask[]>("tasks", () => allTasks);

  const addTask = (
    data: Pick<ITask, "title" | "description">
  ) => {
    const newTask: ITask = {
      id: tasks.value.length + 1,
      ...data,
      isCompleted: false,
    };

    tasks.value = [...tasks.value, newTask];
  };

  const updateTask = (
    id: number,
    data: Pick<ITask, "title" | "description">
  ) => {
    tasks.value = tasks.value.map((task) =>
      task.id === id ? { ...task, ...data } : task
    );
  };

  const deleteTask = (id: number) => {
    tasks.value = tasks.value.filter(
      (task) => task.id !== id
    );
  };

  const toggleTask = (id: number) => {
    tasks.value = tasks.value.map((task) =>
      task.id === id
        ? { ...task, isCompleted: !task.isCompleted }
        : task
    );
  };

  return {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    toggleTask,
  };
};
