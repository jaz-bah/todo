import { authOptions } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import Todo from "@/models/todo.model";
import TodoOrder from "@/models/todoOrder.model";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectToDatabase();
    const userId: string = session.user.id as string;
    const { task, description } = await req.json();
    const todo = await Todo.findById(id);
    if (!todo) {
      return NextResponse.json({ message: "Todo not found" }, { status: 404 });
    }
    if (todo.userId.toString() !== userId) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }
    todo.task = task;
    todo.description = description;
    await todo.save();

    return NextResponse.json(
      {
        message: "Todo updated successfully",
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

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectToDatabase();
    const userId: string = session.user.id as string;
    const todo = await Todo.findById(id);
    if (!todo) {
      return NextResponse.json({ message: "Todo not found" }, { status: 404 });
    }

    console.log(todo.userId.toString(), userId);

    if (todo.userId.toString() !== userId) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }
    await todo.deleteOne({ _id: id });
    const todoOrder = await TodoOrder.findOne({ userId });
    if (todoOrder) {
      const index = todoOrder.order.indexOf(id);
      if (index !== -1) {
        todoOrder.order.splice(index, 1);
        await todoOrder.save();
      }
    }
    
    return NextResponse.json(
      {
        message: "Todo deleted successfully",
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




