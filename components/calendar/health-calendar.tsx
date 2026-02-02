"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Cycle {
  id: string;
  start_date: string;
  end_date: string | null;
  cycle_length: number | null;
}

interface PeriodLog {
  id: string;
  log_date: string;
  flow_intensity: string | null;
}

interface Mood {
  id: string;
  log_date: string;
  mood: string;
  intensity: number;
}

interface Symptom {
  id: string;
  log_date: string;
  symptom: string;
  severity: number;
}

interface Pregnancy {
  id: string;
  due_date: string;
  current_week: number;
}

interface Appointment {
  id: string;
  appointment_date: string;
  appointment_type: string | null;
  doctor_name: string | null;
  completed: boolean;
}

interface KickCount {
  id: string;
  date: string;
  count: number;
}

interface HealthCalendarProps {
  cycles: Cycle[];
  periodLogs: PeriodLog[];
  moods: Mood[];
  symptoms: Symptom[];
  pregnancy: Pregnancy | null;
  appointments: Appointment[];
  kickCounts: KickCount[];
}

const MOOD_EMOJI: Record<string, string> = {
  happy: "😊",
  sad: "😢",
  anxious: "😰",
  irritable: "😤",
  energetic: "⚡",
  tired: "😴",
  calm: "😌",
  stressed: "😫",
};

export default function HealthCalendar({
  cycles,
  periodLogs,
  moods,
  symptoms,
  pregnancy,
  appointments,
  kickCounts,
}: HealthCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  // Get the first day of the month
  const firstDayOfMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    1
  );
  const lastDayOfMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1,
    0
  );

  // Get the day of week for the first day (0 = Sunday)
  const startingDayOfWeek = firstDayOfMonth.getDay();
  const daysInMonth = lastDayOfMonth.getDate();

  // Create array of days
  const days: (number | null)[] = [];
  for (let i = 0; i < startingDayOfWeek; i++) {
    days.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  // Helper to get date string
  const getDateString = (day: number) => {
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    return date.toISOString().split("T")[0];
  };

  // Build data map for each day
  const dayDataMap: Record<
    string,
    {
      period?: PeriodLog;
      moods: Mood[];
      symptoms: Symptom[];
      cycleStart?: boolean;
      appointment?: Appointment;
      kicks?: KickCount;
    }
  > = {};

  periodLogs.forEach((log) => {
    if (!dayDataMap[log.log_date]) dayDataMap[log.log_date] = { moods: [], symptoms: [] };
    dayDataMap[log.log_date].period = log;
  });

  moods.forEach((mood) => {
    if (!dayDataMap[mood.log_date]) dayDataMap[mood.log_date] = { moods: [], symptoms: [] };
    dayDataMap[mood.log_date].moods.push(mood);
  });

  symptoms.forEach((symptom) => {
    if (!dayDataMap[symptom.log_date])
      dayDataMap[symptom.log_date] = { moods: [], symptoms: [] };
    dayDataMap[symptom.log_date].symptoms.push(symptom);
  });

  cycles.forEach((cycle) => {
    if (!dayDataMap[cycle.start_date])
      dayDataMap[cycle.start_date] = { moods: [], symptoms: [] };
    dayDataMap[cycle.start_date].cycleStart = true;
  });

  appointments.forEach((apt) => {
    const dateStr = apt.appointment_date.split("T")[0];
    if (!dayDataMap[dateStr]) dayDataMap[dateStr] = { moods: [], symptoms: [] };
    dayDataMap[dateStr].appointment = apt;
  });

  kickCounts.forEach((kick) => {
    if (!dayDataMap[kick.date]) dayDataMap[kick.date] = { moods: [], symptoms: [] };
    dayDataMap[kick.date].kicks = kick;
  });

  // Navigate months
  const goToPreviousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    setSelectedDate(null);
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    setSelectedDate(null);
  };

  const goToToday = () => {
    setCurrentDate(new Date());
    setSelectedDate(new Date().toISOString().split("T")[0]);
  };

  // Get selected day data
  const selectedDayData = selectedDate ? dayDataMap[selectedDate] : null;

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {/* Calendar */}
      <Card className="border-2 border-pink-100 lg:col-span-2">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl text-gray-900">
                {currentDate.toLocaleDateString("en-US", {
                  month: "long",
                  year: "numeric",
                })}
              </CardTitle>
              <CardDescription>Click on a day to see details</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={goToPreviousMonth}>
                ←
              </Button>
              <Button variant="outline" size="sm" onClick={goToToday}>
                Today
              </Button>
              <Button variant="outline" size="sm" onClick={goToNextMonth}>
                →
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Day headers */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <div
                key={day}
                className="text-center text-sm font-medium text-gray-500 py-2"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Calendar grid */}
          <div className="grid grid-cols-7 gap-1">
            {days.map((day, index) => {
              if (day === null) {
                return <div key={`empty-${index}`} className="aspect-square" />;
              }

              const dateStr = getDateString(day);
              const data = dayDataMap[dateStr];
              const isToday = dateStr === new Date().toISOString().split("T")[0];
              const isSelected = dateStr === selectedDate;
              const hasPeriod = data?.period;
              const hasMood = data?.moods && data.moods.length > 0;
              const hasSymptom = data?.symptoms && data.symptoms.length > 0;
              const hasAppointment = data?.appointment;
              const hasKicks = data?.kicks;
              const isCycleStart = data?.cycleStart;

              return (
                <button
                  key={day}
                  onClick={() => setSelectedDate(dateStr)}
                  className={`aspect-square p-1 rounded-lg transition-all relative ${
                    isSelected
                      ? "bg-pink-500 text-white ring-2 ring-pink-500 ring-offset-2"
                      : isToday
                        ? "bg-pink-100 text-pink-800"
                        : hasPeriod
                          ? "bg-pink-50"
                          : "hover:bg-gray-100"
                  }`}
                >
                  <span
                    className={`text-sm font-medium ${
                      isSelected ? "text-white" : ""
                    }`}
                  >
                    {day}
                  </span>

                  {/* Indicators */}
                  <div className="absolute bottom-1 left-1 right-1 flex justify-center gap-0.5 flex-wrap">
                    {hasPeriod && (
                      <div
                        className={`w-1.5 h-1.5 rounded-full ${
                          hasPeriod.flow_intensity === "heavy"
                            ? "bg-pink-600"
                            : hasPeriod.flow_intensity === "medium"
                              ? "bg-pink-400"
                              : "bg-pink-300"
                        }`}
                      />
                    )}
                    {hasMood && (
                      <div className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                    )}
                    {hasSymptom && (
                      <div className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                    )}
                    {hasAppointment && (
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                    )}
                    {hasKicks && (
                      <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                    )}
                  </div>

                  {/* Cycle start indicator */}
                  {isCycleStart && (
                    <div className="absolute top-0.5 right-0.5 w-2 h-2 bg-red-500 rounded-full" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Legend */}
          <div className="flex flex-wrap items-center gap-4 mt-4 pt-4 border-t text-xs">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-pink-400" />
              <span>Period</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-purple-400" />
              <span>Mood</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-orange-400" />
              <span>Symptom</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-blue-400" />
              <span>Appointment</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-green-400" />
              <span>Kicks</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-red-500" />
              <span>Cycle Start</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Day Details */}
      <Card className="border-2 border-pink-100">
        <CardHeader>
          <CardTitle className="text-xl text-gray-900">
            {selectedDate
              ? new Date(selectedDate + "T00:00:00").toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                })
              : "Select a Day"}
          </CardTitle>
          <CardDescription>
            {selectedDate ? "Details for this day" : "Click on a day to see details"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {selectedDate && selectedDayData ? (
            <div className="space-y-4">
              {/* Period */}
              {selectedDayData.period && (
                <div className="p-3 bg-pink-50 rounded-lg">
                  <p className="text-sm font-medium text-pink-800">Period Day</p>
                  <p className="text-pink-700 capitalize">
                    Flow: {selectedDayData.period.flow_intensity || "Not specified"}
                  </p>
                </div>
              )}

              {/* Cycle Start */}
              {selectedDayData.cycleStart && (
                <div className="p-3 bg-red-50 rounded-lg">
                  <p className="text-sm font-medium text-red-800">
                    New Cycle Started
                  </p>
                </div>
              )}

              {/* Moods */}
              {selectedDayData.moods.length > 0 && (
                <div className="p-3 bg-purple-50 rounded-lg">
                  <p className="text-sm font-medium text-purple-800 mb-2">Moods</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedDayData.moods.map((mood) => (
                      <span
                        key={mood.id}
                        className="inline-flex items-center gap-1 px-2 py-1 bg-white rounded-full text-sm"
                      >
                        <span>{MOOD_EMOJI[mood.mood] || "😐"}</span>
                        <span className="capitalize">{mood.mood}</span>
                        <span className="text-gray-500">({mood.intensity}/5)</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Symptoms */}
              {selectedDayData.symptoms.length > 0 && (
                <div className="p-3 bg-orange-50 rounded-lg">
                  <p className="text-sm font-medium text-orange-800 mb-2">
                    Symptoms
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedDayData.symptoms.map((symptom) => (
                      <span
                        key={symptom.id}
                        className="inline-flex items-center gap-1 px-2 py-1 bg-white rounded-full text-sm capitalize"
                      >
                        {symptom.symptom.replace("_", " ")}
                        <span className="text-gray-500">
                          ({symptom.severity}/5)
                        </span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Appointment */}
              {selectedDayData.appointment && (
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm font-medium text-blue-800">Appointment</p>
                  <p className="text-blue-700 capitalize">
                    {selectedDayData.appointment.appointment_type || "General"}
                  </p>
                  {selectedDayData.appointment.doctor_name && (
                    <p className="text-blue-600 text-sm">
                      {selectedDayData.appointment.doctor_name}
                    </p>
                  )}
                </div>
              )}

              {/* Kicks */}
              {selectedDayData.kicks && (
                <div className="p-3 bg-green-50 rounded-lg">
                  <p className="text-sm font-medium text-green-800">Kick Count</p>
                  <p className="text-2xl font-bold text-green-700">
                    {selectedDayData.kicks.count} kicks
                  </p>
                </div>
              )}

              {/* No data message */}
              {!selectedDayData.period &&
                selectedDayData.moods.length === 0 &&
                selectedDayData.symptoms.length === 0 &&
                !selectedDayData.appointment &&
                !selectedDayData.kicks &&
                !selectedDayData.cycleStart && (
                  <div className="text-center py-8">
                    <p className="text-gray-500">No data logged for this day</p>
                  </div>
                )}
            </div>
          ) : selectedDate ? (
            <div className="text-center py-8">
              <p className="text-gray-500">No data logged for this day</p>
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📅</span>
              </div>
              <p className="text-gray-500">
                Select a day to view your logged health data
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
