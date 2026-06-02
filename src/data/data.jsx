
import {
  LayoutDashboard,
  GraduationCap,
  Users,
  BookOpen,
  Settings,
  LogOut,
} from "lucide-react";
export const sidebarItems = [
    {
        title: "Home",
        path: "/",
        icon: LayoutDashboard
    },
    {
        title: "Students",
        path: "/students",
        icon: GraduationCap
    },
    {
        title: "Teachers",
        path: "/teachers",
        icon: Users
    },
    {
        title: "Courses",
        path: "/courses",
        icon: BookOpen
    },
    {
        title: "Settings",
        path: "/settings",
        icon: Settings
    },
    {
        title: "Logout",
        path: "/logout",
        icon: LogOut
    }
]

