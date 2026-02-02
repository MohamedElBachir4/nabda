"use client";

import Link from "next/link";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface QuickActionsProps {
  pregnancyId: string;
}

export default function QuickActions({ pregnancyId }: QuickActionsProps) {
  const actions = [
    {
      href: `/dashboard/pregnancy/kicks?id=${pregnancyId}`,
      icon: "👣",
      title: "Kick Counter",
      description: "Track baby movements",
      color: "from-pink-50 to-pink-100 hover:border-pink-300",
    },
    {
      href: `/dashboard/pregnancy/contractions?id=${pregnancyId}`,
      icon: "⏱️",
      title: "Contraction Timer",
      description: "Time your contractions",
      color: "from-purple-50 to-purple-100 hover:border-purple-300",
    },
    {
      href: `/dashboard/pregnancy/weight?id=${pregnancyId}`,
      icon: "⚖️",
      title: "Weight Log",
      description: "Track weight changes",
      color: "from-blue-50 to-blue-100 hover:border-blue-300",
    },
    {
      href: "/dashboard/chat",
      icon: "💬",
      title: "AI Assistant",
      description: "Get pregnancy advice",
      color: "from-green-50 to-green-100 hover:border-green-300",
    },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-gray-900">Quick Actions</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {actions.map((action) => (
          <Link key={action.title} href={action.href}>
            <Card
              className={`border-2 border-transparent bg-gradient-to-br ${action.color} cursor-pointer transition-all hover:shadow-lg h-full`}
            >
              <CardHeader>
                <div className="w-14 h-14 bg-white/80 rounded-xl flex items-center justify-center mb-3 shadow-sm">
                  <span className="text-3xl">{action.icon}</span>
                </div>
                <CardTitle className="text-xl text-gray-900">{action.title}</CardTitle>
                <CardDescription className="text-gray-600">
                  {action.description}
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
