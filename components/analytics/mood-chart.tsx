"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface Mood {
  id: string;
  log_date: string;
  mood: string;
  intensity: number;
}

interface MoodChartProps {
  moods: Mood[];
  moodCounts: Record<string, number>;
}

const MOOD_CONFIG: Record<string, { emoji: string; color: string; label: string }> = {
  happy: { emoji: "😊", color: "bg-yellow-400", label: "Happy" },
  sad: { emoji: "😢", color: "bg-blue-400", label: "Sad" },
  anxious: { emoji: "😰", color: "bg-purple-400", label: "Anxious" },
  irritable: { emoji: "😤", color: "bg-red-400", label: "Irritable" },
  energetic: { emoji: "⚡", color: "bg-orange-400", label: "Energetic" },
  tired: { emoji: "😴", color: "bg-gray-400", label: "Tired" },
  calm: { emoji: "😌", color: "bg-green-400", label: "Calm" },
  stressed: { emoji: "😫", color: "bg-pink-400", label: "Stressed" },
};

export default function MoodChart({ moods, moodCounts }: MoodChartProps) {
  const totalMoods = moods.length;
  const sortedMoods = Object.entries(moodCounts).sort(([, a], [, b]) => b - a);

  if (totalMoods === 0) {
    return (
      <Card className="border-2 border-purple-100">
        <CardHeader>
          <CardTitle className="text-xl text-gray-900">Mood Distribution</CardTitle>
          <CardDescription>See your mood patterns</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <p className="text-gray-500">Start logging moods to see your patterns</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-2 border-purple-100">
      <CardHeader>
        <CardTitle className="text-xl text-gray-900">Mood Distribution</CardTitle>
        <CardDescription>Last 30 days ({totalMoods} entries)</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Mood bars */}
          <div className="space-y-3">
            {sortedMoods.map(([mood, count]) => {
              const config = MOOD_CONFIG[mood] || {
                emoji: "😐",
                color: "bg-gray-400",
                label: mood,
              };
              const percentage = (count / totalMoods) * 100;

              return (
                <div key={mood} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{config.emoji}</span>
                      <span className="text-gray-700">{config.label}</span>
                    </div>
                    <span className="text-gray-500">
                      {count} ({Math.round(percentage)}%)
                    </span>
                  </div>
                  <div className="h-4 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${config.color} rounded-full transition-all duration-500`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Timeline (last 14 days) */}
          <div className="pt-4 border-t">
            <h4 className="text-sm font-medium text-gray-700 mb-3">
              Recent Mood Timeline
            </h4>
            <div className="flex flex-wrap gap-1">
              {moods.slice(-14).map((mood) => {
                const config = MOOD_CONFIG[mood.mood] || {
                  emoji: "😐",
                  color: "bg-gray-400",
                  label: mood.mood,
                };

                return (
                  <div
                    key={mood.id}
                    className={`w-10 h-10 ${config.color} rounded-lg flex items-center justify-center`}
                    title={`${mood.log_date}: ${config.label} (${mood.intensity}/5)`}
                  >
                    <span className="text-lg">{config.emoji}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
