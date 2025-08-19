"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { updateTodoAction } from "@/actions/todo.action";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { ITodoPayload, ITodoResponse } from "@/types/todo.type";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Textarea } from "../ui/textarea";

const formSchema = z.object({
  task: z.string().min(2, {
    message: "Task is required",
  }),
  description: z.string().min(2, {
    message: "Description is required",
  }),
});

interface Props {
  closeModal: () => void;
  todo: ITodoResponse;
}

export function EditTaskForm({ closeModal, todo }: Props) {
  // states
  const [isSubmitting, setIsSubmitting] = useState(false);

  const queryClient = useQueryClient();

  // form intial values
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      task: todo.task,
      description: todo.description,
    },
  });

  // create todo mutation
  const createTodoMutation = useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: ITodoPayload }) =>
      updateTodoAction(id, payload),
    onSuccess: () => {
      toast.success("Todo updated successfully");
    },
    onError: () => {
      toast.error("Failed to update todo");
    },
    onSettled: () => {
      form.reset();
      closeModal();
      setIsSubmitting(false);
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  // form submit handler
  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    createTodoMutation.mutate({ id: todo._id.toString(), payload: values });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="task"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Task</FormLabel>
              <FormControl>
                <Input placeholder="Add a task" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea placeholder="Add a description" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex justify-end gap-2">
          <Button onClick={closeModal} variant="outline">
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <Loader className="w-4 h-4 animate-spin" />
            ) : (
              "Submit"
            )}
          </Button>
        </div>
      </form>
    </Form>
  );
}
