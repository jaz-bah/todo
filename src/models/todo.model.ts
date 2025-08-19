import { Schema, model, models } from "mongoose";
import { ITodo } from "../types/todo.type";

const todoSchema = new Schema<ITodo>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    task: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Todo = models?.Todo || model<ITodo>("Todo", todoSchema);
export default Todo;
