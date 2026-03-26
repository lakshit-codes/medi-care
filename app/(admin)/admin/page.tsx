"use client";

import { motion } from "framer-motion";
import { 
  Users, 
  Stethoscope, 
  Calendar, 
  Bell, 
  TrendingUp, 
  ArrowUpRight,
  Plus
} from "lucide-react";
import Link from "next/link";

const stats = [
  { name: "Total Doctors", value: "12", icon: Users, change: "+2 this month", trend: "up" },
  { name: "Total Services", value: "8", icon: Stethoscope, change: "Stable", trend: "none" },
  { name: "Appointments", value: "48", icon: Calendar, change: "+12.5%", trend: "up" },
  { name: "New Leads", value: "24", icon: Bell, change: "+4 today", trend: "up" },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
          <p className="text-muted-foreground">Welcome back! Here's what's happening today.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/admin/appointments"
            className="inline-flex items-center justify-center h-11 px-6 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Appointment
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-6 rounded-3xl bg-card border border-border shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
              <div className="flex items-center gap-1 text-emerald-500 text-sm font-medium bg-emerald-500/10 px-2 py-1 rounded-lg">
                <TrendingUp className="w-4 h-4" />
                {stat.change}
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">{stat.name}</p>
              <h3 className="text-3xl font-bold mt-1">{stat.value}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="p-8 rounded-[2rem] bg-card border border-border shadow-sm">
          <h3 className="text-xl font-bold mb-6">Recent Reports</h3>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-muted/50 hover:bg-muted transition-colors cursor-pointer group">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-background flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold">Weekly Patient Report</p>
                    <p className="text-sm text-muted-foreground">Generated 2 hours ago</p>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
            ))}
          </div>
        </div>

        <div className="p-8 rounded-[2rem] bg-primary text-primary-foreground shadow-xl shadow-primary/20">
          <h3 className="text-xl font-bold mb-4 text-white">System Status</h3>
          <p className="text-primary-foreground/80 mb-8 max-w-sm">
            All systems are operational. You have 3 pending appointments that need confirmation.
          </p>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10">
              <span className="font-medium text-white">Database Status</span>
              <span className="px-2 py-1 rounded-lg bg-emerald-500 text-[10px] font-bold uppercase tracking-wider text-white">Online</span>
            </div>
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10">
              <span className="font-medium text-white">API Server</span>
              <span className="px-2 py-1 rounded-lg bg-emerald-500 text-[10px] font-bold uppercase tracking-wider text-white">Stable</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
