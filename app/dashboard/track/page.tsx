"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PeriodTracker from "@/components/tracking/period-tracker";
import MoodTracker from "@/components/tracking/mood-tracker";
import SymptomTracker from "@/components/tracking/symptom-tracker";
import { useSearchParams } from "next/navigation";

export default function TrackPage() {
  const searchParams = useSearchParams();
  const defaultTab = searchParams.get("tab") || "period";

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Track Your Health</h1>
        <p className="text-muted-foreground">
          Log your period, moods, and symptoms to get personalized insights
        </p>
      </div>

      <Tabs defaultValue={defaultTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="period">Period</TabsTrigger>
          <TabsTrigger value="mood">Mood</TabsTrigger>
          <TabsTrigger value="symptoms">Symptoms</TabsTrigger>
        </TabsList>

        <TabsContent value="period" className="mt-6">
          <PeriodTracker />
        </TabsContent>

        <TabsContent value="mood" className="mt-6">
          <MoodTracker />
        </TabsContent>

        <TabsContent value="symptoms" className="mt-6">
          <SymptomTracker />
        </TabsContent>
      </Tabs>
    </div>
  );
}
