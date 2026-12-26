import React from "react";
import { format } from "date-fns";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DailyWordsChart({ entries }) {
  const data = entries.map((e) => ({
    label: format(new Date(e.entry_date), "MMM d"),
    words: e.words || 0,
  }));
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-heading">Words per day</CardTitle>
      </CardHeader>
      <CardContent>
        {data.length === 0 ? (
          <p className="text-muted-foreground italic py-10 text-center">
            No entries yet — log your first day above.
          </p>
        ) : (
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#d9cba8" vertical={false} />
              <XAxis
                dataKey="label"
                tick={{ fontSize: 11, fill: "#8a7a5f" }}
                tickLine={false}
                axisLine={{ stroke: "#d9cba8" }}
                interval="preserveStartEnd"
              />
              <YAxis
                tick={{ fontSize: 11, fill: "#8a7a5f" }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                contentStyle={{
                  background: "#fdf8ec",
                  border: "1px solid #d9cba8",
                  borderRadius: 6,
                  fontFamily: "var(--font-mono)",
                }}
                labelStyle={{ color: "#5b4a32" }}
                cursor={{ fill: "rgba(124,82,16,0.08)" }}
              />
              <Bar dataKey="words" fill="#7c5210" radius={[3, 3, 0, 0]} maxBarSize={36} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}
