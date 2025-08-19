"use client";

import { LogOut, Plus } from "lucide-react";
import { signOut } from "next-auth/react";
import { useState } from "react";
import { AddTaskForm } from "../form/AddTaskForm";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle
} from "../ui/dialog";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full h-16 bg-accent border-b-1">
      <div className="w-full max-w-6xl mx-auto h-full flex items-center justify-between px-2">
        <div className="text-2xl font-bold">Todo</div>
        <div className="flex items-center gap-4">
          <Button onClick={() => setOpen(true)}>
            Add <Plus className="w-4 h-4" />{" "}
          </Button>

          <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Task</DialogTitle>
              </DialogHeader>

              <AddTaskForm closeModal={() => setOpen(false)} />
            </DialogContent>
          </Dialog>

          <Button
            variant={"destructive"}
            onClick={() => {
              signOut({
                callbackUrl: "/signin",
              });
            }}
          >
            Logout
            <LogOut className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </nav>
  );
}
