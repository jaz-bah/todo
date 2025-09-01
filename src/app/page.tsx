"use client";

import TodoCard from "@/components/card/TodoCard";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteTodoAction, getAllTodosAction } from "@/actions/todo.action";
import { Loader } from "lucide-react";
import { ITodoResponse } from "@/types/todo.type";
import { toast } from "sonner";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { EditTaskForm } from "@/components/form/EditTaskForm";
import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
} from "@hello-pangea/dnd";
import mongoose from "mongoose";
import { updateTodoOrder } from "@/actions/todoOrder.action";

export default function Home() {
  const queryClient = useQueryClient();

  // states
  const [isCompleting, setIsCompleting] = useState(false);
  const [completingId, setCompletingId] = useState<string | null>(null);

  // get all todos query
  const { data: todos, isLoading } = useQuery<ITodoResponse[]>({
    queryKey: ["todos"],
    queryFn: getAllTodosAction,
  });

  // delete todo mutation
  const deleteTodoMutation = useMutation({
    mutationFn: (todoId: string) => deleteTodoAction(todoId),
    onSuccess: () => {
      toast.success("Task completed");
    },
    onError: () => {
      toast.error("Failed to complete task");
    },
    onSettled: () => {
      setIsCompleting(false);
      setCompletingId(null);
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  // handle complete task
  const handleCompleteTask = (todo: ITodoResponse) => {
    setCompletingId(todo._id.toString());
    setIsCompleting(true);
    deleteTodoMutation.mutate(todo._id.toString());
  };

  // update todo order mutation
  const updateTodoOrderMutation = useMutation({
    mutationFn: (order: mongoose.Types.ObjectId[]) => updateTodoOrder(order),
    onSuccess: () => {
      toast.success("Todo order updated");
    },
    onError: () => {
      toast.error("Failed to update todo order");
    },
  });
  

  // edit states
  const [editModalState, setEditModalState] = useState(false);
  const [todoToEdit, setTodoToEdit] = useState<ITodoResponse | null>(null);

  // handle drag end
  const handleDragEnd = async (result: DropResult) => {
    if (!result.destination || !todos) return;

    const reordered = Array.from(todos);
    const [moved] = reordered.splice(result.source.index, 1);
    reordered.splice(result.destination.index, 0, moved);

    // optimistic update
    queryClient.setQueryData(["todos"], reordered);

    // update todo order
    updateTodoOrderMutation.mutate(reordered.map((todo) => todo._id));
  };

  return (
    <div className="w-full p-2">
      <div className="w-full max-w-6xl mx-auto flex flex-col gap-2">
        {isLoading && <Loader className="w-8 h-8 animate-spin mx-auto" />}

        {todos && (
          <DragDropContext onDragEnd={handleDragEnd}>
            <Droppable droppableId="todos">
              {(provided) => (
                <div {...provided.droppableProps} ref={provided.innerRef}>
                  {todos.map((todo: ITodoResponse, index: number) => (
                    <Draggable
                      key={todo._id.toString()}
                      draggableId={todo._id.toString()}
                      index={index}
                    >
                      {(provided) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          className="mb-2"
                        >
                          <TodoCard
                            todo={todo}
                            isCompleting={isCompleting}
                            completingId={completingId}
                            setEditModalState={setEditModalState}
                            setTodoToEdit={setTodoToEdit}
                            handleCompleteTask={handleCompleteTask}
                          />
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>
        )}

        <Dialog open={editModalState} onOpenChange={setEditModalState}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit Task</DialogTitle>
            </DialogHeader>
            {todoToEdit && (
              <EditTaskForm
                todo={todoToEdit}
                closeModal={() => setEditModalState(false)}
              />
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
