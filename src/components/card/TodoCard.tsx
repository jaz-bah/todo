"use client";
import { useRef, useState } from "react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader } from "../ui/card";
import { ITodoResponse } from "@/types/todo.type";
import { Loader } from "lucide-react";

interface Props {
  todo: ITodoResponse;
  isCompleting: boolean;
  completingId: string | null;
  handleCompleteTask: (todo: ITodoResponse) => void;
  setEditModalState: (state: boolean) => void;
  setTodoToEdit: (todo: ITodoResponse | null) => void;
}

export default function TodoCard({
  todo,
  isCompleting,
  completingId,
  handleCompleteTask,
  setEditModalState,
  setTodoToEdit,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const date = new Date(todo.createdAt);
  const formattedDate = date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // handle edit
  const handleEdit = () => {
    setEditModalState(true);
    setTodoToEdit(todo);
  };

  return (
    <Card className="w-full p-2 gap-0" onClick={() => setIsOpen(!isOpen)}>
      <CardHeader className="flex items-center justify-between px-2">
        <div className="flex flex-col">
          <h2 className="text-xl font-bold">{todo.task}</h2>
          <p className="text-sm text-gray-500">{formattedDate}</p>
        </div>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={handleEdit}>
            Edit
          </Button>

          <Button
            onClick={() => handleCompleteTask(todo)}
            disabled={isCompleting || completingId === todo._id.toString()}
          >
            {isCompleting && completingId === todo._id.toString() ? (
              <Loader className="w-8 h-8 animate-spin" />
            ) : (
              "Complete"
            )}
          </Button>
        </div>
      </CardHeader>

      <CardContent
        className={`todo-content px-2 h-[0px] overflow-hidden transition-all duration-300`}
        style={{ height: isOpen ? contentRef?.current?.offsetHeight + "px" : "0px" }}
      >
        <div ref={contentRef} className="flex flex-col gap-2 py-2">
          <p className="text-sm text-gray-500">{todo.description}</p>
        </div>
      </CardContent>
    </Card>
  );
}
