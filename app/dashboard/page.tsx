import { createClient } from "@/lib/supabase/server";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import Link from "next/link";
import { 
  HeartPulse, 
  Library, 
  Calendar, 
  Baby, 
  Stethoscope, 
  Smile, 
  BookOpen, 
  Users,
  Bell,
  Sparkles
} from "lucide-react";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const userName = user?.user_metadata?.full_name?.split(" ")[0] || "يا غالية";
  const currentWeek = 22; // Mocked for now
  const progressPercentage = (currentWeek / 40) * 100;

  const actions = [
    { title: "متابعة الحمل", icon: HeartPulse, href: "/dashboard/pregnancy", color: "text-pink-500", bg: "bg-pink-100" },
    { title: "المكتبة", icon: Library, href: "/dashboard/library", color: "text-blue-500", bg: "bg-blue-100" },
    { title: "المواعيد", icon: Calendar, href: "/dashboard/calendar", color: "text-purple-500", bg: "bg-purple-100" },
    { title: "استعدي للولادة", icon: Baby, href: "/dashboard/prep", color: "text-orange-500", bg: "bg-orange-100" },
    { title: "السجل الطبي", icon: Stethoscope, href: "/dashboard/medical", color: "text-red-500", bg: "bg-red-100" },
    { title: "رفاهية", icon: Smile, href: "/dashboard/wellbeing", color: "text-green-500", bg: "bg-green-100" },
    { title: "تجربتك", icon: BookOpen, href: "/dashboard/journal", color: "text-teal-500", bg: "bg-teal-100" },
    { title: "ما بعد الولادة", icon: Users, href: "/dashboard/baby-care", color: "text-indigo-500", bg: "bg-indigo-100" },
  ];

  return (
    <div className="max-w-md mx-auto space-y-6 pb-24" dir="rtl">
      {/* Welcome Header & Progress */}
      <div className="flex items-center justify-between bg-white rounded-3xl p-5 shadow-sm border border-pink-100">
        <div>
          <h1 className="text-xl font-bold text-gray-800">أهلاً بكِ، {userName} ✨</h1>
          <p className="text-pink-600 font-medium mt-1">أنتِ في الأسبوع {currentWeek}</p>
        </div>
        
        {/* Progress Ring */}
        <div className="relative w-16 h-16">
          <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 36 36">
            <path
              className="text-gray-100"
              strokeDasharray="100, 100"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              stroke="currentColor"
              strokeWidth="3"
              fill="none"
            />
            <path
              className="text-pink-500"
              strokeDasharray={`${progressPercentage}, 100`}
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              stroke="currentColor"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-gray-700">
            {currentWeek}
          </div>
        </div>
      </div>

      {/* Central Card */}
      <Card className="border border-pink-100 bg-gradient-to-r from-pink-50 to-white shadow-sm overflow-hidden rounded-3xl">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="space-y-2 max-w-[65%]">
              <h2 className="text-lg font-bold text-gray-800">حجم طفلك الآن</h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                "أنا الآن بحجم حبة البابايا الطازجة! 🍈 أسمع دقات قلبك يا أمي، وهي أجمل موسيقى بالنسبة لي."
              </p>
            </div>
            <div className="text-6xl pr-4 animate-bounce">
              🍈
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 2x4 Grid of 8 Actions */}
      <div>
        <h3 className="text-lg font-bold text-gray-800 mb-4 px-1">الخدمات الأساسية</h3>
        <div className="grid grid-cols-4 gap-3">
          {actions.map((action, i) => (
            <Link key={i} href={action.href} className="flex flex-col items-center gap-2 group">
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${action.bg} shadow-sm group-hover:scale-105 transition-transform`}>
                <action.icon className={`w-7 h-7 ${action.color}`} />
              </div>
              <span className="text-[11px] font-medium text-center text-gray-700 leading-tight">
                {action.title}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Feed */}
      <div className="space-y-4 pt-4">
        {/* Daily Tip */}
        <div className="bg-blue-50/80 rounded-3xl p-5 border border-blue-100">
          <div className="flex items-center gap-2 mb-2 text-blue-800 font-bold">
            <Sparkles className="w-5 h-5" />
            <h3>نصيحة اليوم</h3>
          </div>
          <p className="text-sm text-blue-900 leading-relaxed">
            تأكدي من شرب كميات كافية من الماء اليوم للحفاظ على نشاطك وتقليل الشعور بالتعب.
          </p>
        </div>

        {/* Upcoming Notifications */}
        <div className="bg-purple-50/80 rounded-3xl p-5 border border-purple-100">
          <div className="flex items-center gap-2 mb-3 text-purple-800 font-bold">
            <Bell className="w-5 h-5" />
            <h3>إشعارات قادمة</h3>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-3 bg-white/60 p-3 rounded-2xl">
              <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600 font-bold">
                15
              </div>
              <div>
                <p className="text-sm font-bold text-gray-800">موعد زيارة الطبيبة</p>
                <p className="text-xs text-gray-500">غداً الساعة 10:00 صباحاً</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-white/60 p-3 rounded-2xl">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
                💧
              </div>
              <div>
                <p className="text-sm font-bold text-gray-800">تذكير شرب الماء</p>
                <p className="text-xs text-gray-500">بعد 30 دقيقة</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
