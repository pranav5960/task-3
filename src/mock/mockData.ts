import type { Task } from "../types/task";

export const mockTasks: Task[] = [
  {
    id: "1",
    name: "List Directory",
    owner: "Alice",
    command: "ls -l",
    taskExecutions: [
      {
        startTime: "2025-10-17T12:00:00Z",
        endTime: "2025-10-17T12:00:05Z",
        output: "Documents\nDownloads\nPictures",
      },
    ],
  },
  {
    id: "2",
    name: "Print Working Directory",
    owner: "Bob",
    command: "pwd",
    taskExecutions: [],
  },
];
