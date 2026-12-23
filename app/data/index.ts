export interface ITask {
  id: number;
  title: string;
  description: string;
  isCompleted: boolean;
}

export const allTasks: ITask[] = [
  {
    id: 1,
    title: "Learn Vue.js",
    description: "Understand Vue components and reactivity.",
    isCompleted: true,
  },
  {
    id: 2,
    title: "Learn Nuxt.js",
    description: "Understand Nuxt pages, layouts, and routing.",
    isCompleted: false,
  },
  {
    id: 3,
    title: "Build a Task App",
    description: "Practice CRUD operations with Nuxt.",
    isCompleted: false,
  },
  {
    id: 4,
    title: "Practice TypeScript",
    description: "Improve TypeScript skills with Vue components.",
    isCompleted: false,
  },
];
