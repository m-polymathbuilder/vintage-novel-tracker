import React, { useCallback, useEffect, useState } from "react";
import { addDays, differenceInCalendarDays, format } from "date-fns";
import { base44 } from "@/api/base44Client";
import NovelSetup from "@/components/novel/NovelSetup";
import LogEntryForm from "@/components/novel/LogEntryForm";
import ProgressPie from "@/components/novel/ProgressPie";
import DailyWordsChart from "@/components/novel/DailyWordsChart";
import StatsGrid from "@/components/novel/StatsGrid";
import Milestones from "@/components/novel/Milestones";
import MottoCards from "@/components/novel/MottoCards";
import WritingMusic from "@/components/novel/WritingMusic";
import EditGoalDialog from "@/components/novel/EditGoalDialog";
import MilestoneCelebration from "@/components/novel/MilestoneCelebration";

const DEFAULT_VIDEO_URL =
  "mp/private/6adc8a810c3d1042a95e9620/291cfc5a3_writing-music.m4a";

export default function Home() {
  const [novel, setNovel] = useState(null);
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [celebration, setCelebration] = useState(null);

  const load = useCallback(async () => {
    const page = await base44.entities.Novel.filter({}, { sort: "-created_date", limit: 1 });
    const found = page.items?.[0] ?? null;
    setNovel(found);
    if (found) {
      const entryPage = await base44.entities.WordEntry.filter(
        { novel_id: found.id },
        { sort: "entry_date", limit: 400 }
      );
      setEntries(entryPage.items ?? []);
    } else {
      setEntries([]);
    }
  }, []);

  useEffect(() => {
    load().finally(() => setLoading(false));
  }, [load]);

  const totalWritten = entries.reduce((sum, e) => sum + (e.words || 0), 0);
  const goal = novel?.goal || 0;
  const remaining = Math.max(goal - totalWritten, 0);
  const daysActive = entries.length
    ? differenceInCalendarDays(new Date(), new Date(entries[0].entry_date)) + 1
    : 1;
  const avgDaily = entries.length ? Math.round(totalWritten / daysActive) : 0;
  const projected =
    goal > 0 && remaining === 0
      ? "Finished!"
      : avgDaily > 0
      ? format(addDays(new Date(), Math.ceil(remaining / avgDaily)), "MMM d, yyyy")
      : null;
  const milestones = [...new Set([10000, 25000, Math.round(goal / 2), goal])]
    .filter((m) => m > 0)
    .sort((a, b) => a - b);

  const withSaving = async (fn) => {
    setSaving(true);
    try {
      await fn();
      await load();
    } finally {
      setSaving(false);
    }
  };

  const handleSetup = (title, wordGoal) =>
    withSaving(() =>
      base44.entities.Novel.create({ title, goal: wordGoal, video_url: DEFAULT_VIDEO_URL })
    );

  const handleUpdateNovel = (title, wordGoal) =>
    withSaving(() => base44.entities.Novel.update(novel.id, { title, goal: wordGoal }));

  const handleLog = (date, words, existing) =>
    withSaving(async () => {
      if (existing) {
        await base44.entities.WordEntry.update(existing.id, { words });
      } else {
        await base44.entities.WordEntry.create({ novel_id: novel.id, entry_date: date, words });
      }
      const before = totalWritten - (existing?.words ?? 0);
      const crossed = milestones.filter((m) => before < m && before + words >= m);
      if (crossed.length) setCelebration(crossed[crossed.length - 1]);
    });

  const handleVideoReplace = (file) =>
    withSaving(async () => {
      const { file_uri } = await base44.integrations.Core.UploadPrivateFile({ file });
      await base44.entities.Novel.update(novel.id, { video_url: file_uri });
    });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-secondary border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  if (!novel) {
    return <NovelSetup saving={saving} onSubmit={handleSetup} />;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-screen">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border pb-6">
        <div>
          <p className="font-display text-xs uppercase tracking-[0.3em] text-muted-foreground">
            A novel in progress
          </p>
          <h1 className="font-heading text-4xl sm:text-5xl mt-2">{novel.title}</h1>
          <p className="text-muted-foreground italic mt-2">
            Finish as fast as you can — every word pulls The End closer.
          </p>
        </div>
        <EditGoalDialog novel={novel} saving={saving} onSave={handleUpdateNovel} />
      </header>

      <div className="mt-6">
        <StatsGrid
          written={totalWritten}
          avgDaily={avgDaily}
          remaining={remaining}
          projected={projected}
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mt-6 items-start">
        <div className="lg:col-span-2 space-y-6">
          <LogEntryForm entries={entries} saving={saving} onSubmit={handleLog} />
          <DailyWordsChart entries={entries} />
        </div>
        <div className="space-y-6">
          <ProgressPie written={totalWritten} remaining={remaining} goal={goal} />
          <Milestones milestones={milestones} totalWritten={totalWritten} goal={goal} />
          <WritingMusic
            videoUrl={novel.video_url || DEFAULT_VIDEO_URL}
            saving={saving}
            onReplace={handleVideoReplace}
          />
        </div>
      </div>

      <MottoCards />
      <MilestoneCelebration
        milestone={celebration}
        goal={goal}
        onClose={() => setCelebration(null)}
      />
    </div>
  );
}
