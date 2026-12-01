export type Task = {
  id: number;
  title: string;
  notes?: string;
  completed: boolean;
};

export const INITIAL_TASKS: Task[] = [
  {
    id: 1,
    title: "Review Expo Router navigation",
    notes: "Verify stack routes and dynamic task screen",
    completed: false,
  },
  {
    id: 2,
    title: "Test swipe gesture on device",
    notes: "Confirm press state height is at least 44",
    completed: false,
  },
  {
    id: 3,
    title: "Verify GitHub Pages deep link",
    notes: "Check /tasks/1 after page reload",
    completed: false,
  },
];