import mongoose from "mongoose";

// update todo order
export async function updateTodoOrder(order: mongoose.Types.ObjectId[]) {
  try {
    const response = await fetch("/api/todo-order", {
      method: "POST",
      body: JSON.stringify({
        order,
      }),
    });
    const data = await response.json();
    if (data?.todoOrder) {
      return data;
    }
    throw new Error("Todo order update failed");
  } catch (error) {
    throw new Error("Todo order update failed");
  }
}
