import { prisma } from "./prisma.js";

export const todoService = {
  async getAllTodos() {
    return prisma.TodoList.findMany();
  },

  async addTodo(data) {
    return prisma.TodoList.create({ data });
  },

  async updateTodo(id, data) {
    return prisma.TodoList.update({
      where: { id },
      data,
    });
  },

  async deleteTodo(id) {
    return prisma.TodoList.delete({
      where: { id },
    });
  }
};

