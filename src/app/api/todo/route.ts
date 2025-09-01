import { authOptions } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import Todo from "@/models/todo.model";
import TodoOrder from "@/models/todoOrder.model";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  console.log(req)

  try {
    await connectToDatabase();
    const userId: string = session.user.id as string;
    const todos = await Todo.find({ userId });
    const todoOrder = await TodoOrder.findOne({ userId });

    if (todoOrder) {
      todos.sort((a, b) => {
        return todoOrder.order.indexOf(a._id) - todoOrder.order.indexOf(b._id);
      });
    }

    return NextResponse.json(
      {
        message: "Todos fetched successfully",
        todos,
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    return NextResponse.json(
      {
        message: "Internal server error",
        error: error,
      },
      {
        status: 500,
      }
    );
  }

}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectToDatabase();
    const userId: string = session.user.id as string;
    const { task, description } = await req.json();
    const todo = await Todo.create({
      task,
      description,
      userId,
    });

    const todoOrder = await TodoOrder.findOne({ userId });

    if (todoOrder) {
      todoOrder.order.push(todo._id);
      await todoOrder.save();
    }

    return NextResponse.json(
      {
        message: "Todo created successfully",
        todo,
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    return NextResponse.json(
      {
        message: "Internal server error",
        error: error,
      },
      {
        status: 500,
      }
    );
  }
}
