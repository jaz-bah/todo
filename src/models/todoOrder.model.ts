import { Schema, model, models } from "mongoose";

const todoOrderSchema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  order: [
    {
      type: Schema.Types.ObjectId,
      ref: "Todo",
    },
  ],
});

const TodoOrder = models?.TodoOrder || model("TodoOrder", todoOrderSchema);
export default TodoOrder;