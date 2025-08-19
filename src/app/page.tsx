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

export default function Home() {
  const queryClient = useQueryClient();

  // states
  const [isCompleting, setIsCompleting] = useState(false);
  const [completingId, setCompletingId] = useState<string | null>(null);

  // get all todos query
  const { data: todos, isLoading } = useQuery({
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

  // edit states
  const [editModalState, setEditModalState] = useState(false);
  const [todoToEdit, setTodoToEdit] = useState<ITodoResponse | null>(null);

  return (
    <div className="w-full p-2">
      <div className="w-full max-w-6xl mx-auto flex flex-col gap-2">
        {isLoading && <Loader className="w-8 h-8 animate-spin mx-auto" />}

        {todos &&
          todos.map((todo: ITodoResponse, index: number) => (
            <TodoCard
              key={index}
              todo={todo}
              isCompleting={isCompleting}
              completingId={completingId}
              setEditModalState={setEditModalState}
              setTodoToEdit={setTodoToEdit}
              handleCompleteTask={handleCompleteTask}
            />
          ))}

        <Dialog open={editModalState} onOpenChange={setEditModalState}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit Task</DialogTitle>
            </DialogHeader>
            {todoToEdit && (
              <EditTaskForm todo={todoToEdit} closeModal={() => setEditModalState(false)} />
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
