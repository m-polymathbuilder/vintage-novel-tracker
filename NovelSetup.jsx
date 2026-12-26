import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BookOpen } from "lucide-react";

export default function NovelSetup({ saving, onSubmit }) {
  const [title, setTitle] = useState("");
  const [goal, setGoal] = useState("50000");
  const valid = title.trim() && Number.parseInt(goal, 10) > 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!valid || saving) return;
    onSubmit(title.trim(), Number.parseInt(goal, 10));
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10">
      <Card className="w-full max-w-lg shadow-sm">
        <CardContent className="pt-8 pb-8 px-6 sm:px-8">
          <div className="text-center">
            <BookOpen className="h-8 w-8 mx-auto text-primary/70" />
            <p className="font-display text-xs uppercase tracking-[0.3em] text-muted-foreground mt-4">
              A new manuscript
            </p>
            <h1 className="font-heading text-3xl mt-2">Set up your novel</h1>
            <p className="text-muted-foreground italic mt-3">
              No deadline, no pressure — just finish as fast as you can.
            </p>
          </div>
          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <Label htmlFor="title">Novel title</Label>
              <Input
                id="title"
                placeholder="The working title…"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="goal">Total word goal</Label>
              <Input
                id="goal"
                type="number"
                min="1"
                placeholder="50000"
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
              />
            </div>
            <Button
              type="submit"
              className="w-full font-display text-xs tracking-wider uppercase"
              disabled={!valid || saving}
            >
              {saving ? "Preparing the ink…" : "Begin the journey"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
