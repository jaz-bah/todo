import { ITodoPayload } from "@/types/todo.type";

export async function getAllTodosAction() {
  try {
    const res = await fetch("/api/todo");
    const data = await res.json();
    return data.todos;
  } catch (error) {
    throw error;
  }
}

export async function createTodoAction(payload: ITodoPayload) {
  try {
    const res = await fetch("/api/todo", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    return data.todos;
  } catch (error) {
    throw error;
  }
}

export async function updateTodoAction(id: string, payload: ITodoPayload) {
  try {
    const res = await fetch(`/api/todo/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    return data;
  } catch (error) {
    throw error;
  }
}

export async function deleteTodoAction(id: string) {
  try {
    const res = await fetch(`/api/todo/${id}`, {
      method: "DELETE",
    });
    const data = await res.json();
    return data;
  } catch (error) {
    throw error;
  }
}
