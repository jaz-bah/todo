import { authOptions } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import TodoOrder from "@/models/todoOrder.model";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { ITodoOrder } from "@/types/todo.type";


export async function GET(req: Request){
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectToDatabase();
    const userId: string = session.user.id as string;
    const todoOrder = await TodoOrder.findOne({ userId });
    return NextResponse.json(
      {
        message: "Todo order fetched successfully",
        todoOrder,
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


export async function POST(req: Request){
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectToDatabase();
    const userId: string = session.user.id as string;
    const { order } = await req.json();
    const todoOrder = await TodoOrder.findOne({ userId });
    
    if (todoOrder) {
      todoOrder.order = order;
      await todoOrder.save();
    } else {
      await TodoOrder.create({
        userId,
        order,
      });
    }
    return NextResponse.json(
      {
        message: "Todo order updated successfully",
        todoOrder,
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


