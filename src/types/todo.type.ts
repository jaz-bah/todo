import mongoose from "mongoose";

export interface ITodo {
  userId: mongoose.Types.ObjectId;
  task: string;
  description: string;
}

export interface ITodoResponse {
  _id: mongoose.Types.ObjectId;
  task: string;
  userId: mongoose.Types.ObjectId;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ITodoPayload {
  task: string;
  description: string;
}


export interface ITodoOrder {
  userId: mongoose.Types.ObjectId;
  order: mongoose.Types.ObjectId[];
}