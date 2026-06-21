import api from "../lib/api";

export type Task = {
  id: number;
  title: string;
  description: string;
  isComplete: boolean;
  createdAt: string;
  updatedAt: string;
};

export type CreateTaskBody = Pick<Task, "title" | "description">;
export type UpdateTaskBody = Partial<Pick<Task, "title" | "description" | "isComplete">>;

export const taskService = {
  getAll: async (): Promise<Task[]> => {
    const res = await api.get("/tasks");
    return res.data;
  },

  create: async (body: CreateTaskBody): Promise<Task> => {
    const res = await api.post("/tasks", body);
    return res.data;
  },

  update: async (id: number, body: Partial<CreateTaskBody>): Promise<Task> => {
    const res = await api.put(`/tasks/${id}`, body);
    return res.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/tasks/${id}`);
  },
};