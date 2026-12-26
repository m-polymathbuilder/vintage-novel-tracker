import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PenLine } from "lucide-react";

export default function EditGoalDialog({ novel, saving, onSave }) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState(novel.title);
  const [goal, setGoal] = useState(String(novel.goal));

  useEffect(() => {
    if (open) {
      setTitle(novel.title);
      setGoal(String(novel.goal));
    }
  }, [open, novel]);

  const valid = title.trim() && Number.parseInt(goal, 10) > 0;

  const handleSave = () => {
    onSave(title.trim(), Number.parseInt(goal, 10));
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="font-display text-xs tracking-wider uppercase"
        >
          <PenLine className="h-3.5 w-3.5" /> Edit novel
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle className="font-heading">Edit your novel</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 pt-2">
          <div className="space-y-2">
            <Label htmlFor="novel-title">Title</Label>
            <Input
              id="novel-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="novel-goal">Word goal</Label>
            <Input
              id="novel-goal"
              type="number"
              min="1"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
            />
          </div>
        </div>
        <DialogFooter>
          <Button disabled={!valid || saving} onClick={handleSave}>
            Save changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
