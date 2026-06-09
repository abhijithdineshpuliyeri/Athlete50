import {
  Activity,
  BarChart3,
  Brain,
  Camera,
  Dumbbell,
  Home,
  Pill,
  Salad,
  Settings,
  Trophy,
  ClipboardCheck,
  Route,
} from "lucide-react";

export const dashboardNav = [
  { title: "Dashboard", href: "/dashboard", icon: Home },
  { title: "Daily Check-In", href: "/check-in", icon: ClipboardCheck },
  { title: "Workouts", href: "/workouts", icon: Dumbbell },
  { title: "Running", href: "/running", icon: Route },
  { title: "Nutrition", href: "/nutrition", icon: Salad },
  { title: "Supplements", href: "/supplements", icon: Pill },
  { title: "Progress", href: "/progress", icon: Camera },
  { title: "Analytics", href: "/analytics", icon: BarChart3 },
  { title: "Achievements", href: "/achievements", icon: Trophy },
  { title: "AI Coach", href: "/coach", icon: Brain },
  { title: "Settings", href: "/settings", icon: Settings },
  { title: "Activity", href: "/dashboard", icon: Activity },
];
