import React, { useState } from "react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PenLine } from "lucide-react";

export default function LogEntryForm({ entries, saving, onSubmit }) {
  const [date, setDate] = useState(format(new Date(), "yyyy-MM-dd"));
  const [words, setWords] = useState("");
  const today = format(new Date(), "yyyy-MM-dd");
  const existing = entries.find((e) => e.entry_date === date);
  const count = Number.parseInt(words, 10);
  const valid = words !== "" && Number.isFinite(count) && count >= 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!valid || saving) return;
    onSubmit(date, count, existing);
    setWords("");
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-heading flex items-center gap-2">
          <PenLine className="h-4 w-4" /> Log today's words
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 sm:items-end">
          <div className="flex-1 space-y-1.5">
            <Label htmlFor="entry-date">Date</Label>
            <Input
              id="entry-date"
              type="date"
              max={today}
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <div className="flex-1 space-y-1.5">
            <Label htmlFor="entry-words">Words written</Label>
            <Input
              id="entry-words"
              type="number"
              min="0"
              placeholder="e.g. 1250"
              value={words}
              onChange={(e) => setWords(e.target.value)}
            />
          </div>
          <Button
            type="submit"
            disabled={!valid || saving}
            className="font-display text-xs tracking-wider uppercase"
          >
            {saving ? "Saving…" : existing ? "Update entry" : "Log words"}
          </Button>
        </form>
        {existing && (
          <p className="text-sm text-muted-foreground mt-3 italic">
            {format(new Date(existing.entry_date), "MMM d")} already has{" "}
            {existing.words.toLocaleString()} words — saving will replace it.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
