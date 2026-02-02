"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface Symptom {
  id: string;
  log_date: string;
  symptom: string;
  severity: number;
}

interface SymptomChartProps {
  symptoms: Symptom[];
  symptomCounts: Record<string, number>;
}

const SYMPTOM_CONFIG: Record<string, { icon: string; label: string }> = {
  cramps: { icon: "💢", label: "Cramps" },
  headache: { icon: "🤕", label: "Headache" },
  bloating: { icon: "🎈", label: "Bloating" },
  acne: { icon: "😓", label: "Acne" },
  breast_tenderness: { icon: "💗", label: "Breast Tenderness" },
  fatigue: { icon: "😩", label: "Fatigue" },
  nausea: { icon: "🤢", label: "Nausea" },
  back_pain: { icon: "🔙", label: "Back Pain" },
  food_cravings: { icon: "🍫", label: "Food Cravings" },
  insomnia: { icon: "😴", label: "Insomnia" },
  dizziness: { icon: "💫", label: "Dizziness" },
  hot_flashes: { icon: "🔥", label: "Hot Flashes" },
};

export default function SymptomChart({
  symptoms,
  symptomCounts,
}: SymptomChartProps) {
  const totalSymptoms = symptoms.length;
  const sortedSymptoms = Object.entries(symptomCounts).sort(([, a], [, b]) => b - a);
  const maxCount = sortedSymptoms[0]?.[1] || 1;

  if (totalSymptoms === 0) {
    return (
      <Card className="border-2 border-green-100">
        <CardHeader>
          <CardTitle className="text-xl text-gray-900">Symptom Tracker</CardTitle>
          <CardDescription>Monitor your symptoms over time</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <p className="text-gray-500">
              Start logging symptoms to see patterns
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Calculate average severity per symptom
  const severityBySymptom: Record<string, { total: number; count: number }> = {};
  symptoms.forEach((s) => {
    if (!severityBySymptom[s.symptom]) {
      severityBySymptom[s.symptom] = { total: 0, count: 0 };
    }
    severityBySymptom[s.symptom].total += s.severity;
    severityBySymptom[s.symptom].count += 1;
  });

  return (
    <Card className="border-2 border-green-100">
      <CardHeader>
        <CardTitle className="text-xl text-gray-900">Symptom Analysis</CardTitle>
        <CardDescription>
          Last 30 days ({totalSymptoms} symptom entries)
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-2 gap-6">
          {/* Frequency Chart */}
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-4">
              Most Common Symptoms
            </h4>
            <div className="space-y-3">
              {sortedSymptoms.slice(0, 6).map(([symptom, count]) => {
                const config = SYMPTOM_CONFIG[symptom] || {
                  icon: "•",
                  label: symptom,
                };
                const percentage = (count / maxCount) * 100;
                const avgSeverity =
                  severityBySymptom[symptom]?.total /
                    severityBySymptom[symptom]?.count || 0;

                return (
                  <div key={symptom} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <span>{config.icon}</span>
                        <span className="text-gray-700">{config.label}</span>
                      </div>
                      <span className="text-gray-500">
                        {count}x (avg severity: {avgSeverity.toFixed(1)})
                      </span>
                    </div>
                    <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-green-400 to-green-600 rounded-full transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Severity Heatmap */}
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-4">
              Severity Overview
            </h4>
            <div className="grid grid-cols-4 gap-2">
              {Object.entries(SYMPTOM_CONFIG).map(([symptom, config]) => {
                const avgSeverity = severityBySymptom[symptom]
                  ? severityBySymptom[symptom].total /
                    severityBySymptom[symptom].count
                  : 0;
                const count = symptomCounts[symptom] || 0;

                const bgColor =
                  avgSeverity === 0
                    ? "bg-gray-100"
                    : avgSeverity <= 2
                      ? "bg-green-200"
                      : avgSeverity <= 3
                        ? "bg-yellow-200"
                        : avgSeverity <= 4
                          ? "bg-orange-200"
                          : "bg-red-200";

                return (
                  <div
                    key={symptom}
                    className={`p-3 ${bgColor} rounded-lg text-center transition-all hover:scale-105`}
                    title={`${config.label}: ${count} times, avg severity ${avgSeverity.toFixed(1)}`}
                  >
                    <span className="text-2xl">{config.icon}</span>
                    <p className="text-xs text-gray-600 mt-1 truncate">
                      {config.label}
                    </p>
                    {count > 0 && (
                      <p className="text-xs font-medium text-gray-800">
                        {count}x
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Legend */}
            <div className="flex items-center justify-center gap-2 mt-4 text-xs">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded bg-gray-100" />
                <span>None</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded bg-green-200" />
                <span>Mild</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded bg-yellow-200" />
                <span>Moderate</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded bg-orange-200" />
                <span>Strong</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded bg-red-200" />
                <span>Severe</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
