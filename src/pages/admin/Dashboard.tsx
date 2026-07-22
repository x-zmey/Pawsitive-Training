import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { DollarSign, Users, Calendar, BookOpen } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { getDashboardStats, getBookings, getPayments, type Booking, type Payment } from "@/lib/api";
import { formatCurrency, formatDate } from "@/lib/utils";

export function Dashboard() {
  const [stats, setStats] = useState<{ totalClients: number; activeBookings: number; revenue: number; classesThisWeek: number } | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getDashboardStats(), getBookings(), getPayments()]).then(([s, b, p]) => {
      setStats(s);
      setBookings(b);
      setPayments(p);
      setLoading(false);
    });
  }, []);

  if (loading) return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-28 rounded-xl" />)}
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        <Skeleton className="h-[400px] rounded-xl" />
        <Skeleton className="h-[400px] rounded-xl" />
      </div>
    </div>
  );

  const statCards = [
    { label: "Total Clients", value: stats?.totalClients ?? 0, icon: Users, color: "text-primary" },
    { label: "Active Bookings", value: stats?.activeBookings ?? 0, icon: Calendar, color: "text-secondary" },
    { label: "Revenue", value: formatCurrency(stats?.revenue ?? 0), icon: DollarSign, color: "text-success" },
    { label: "Classes This Week", value: stats?.classesThisWeek ?? 0, icon: BookOpen, color: "text-primary" },
  ];

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-heading text-2xl md:text-3xl font-bold text-primary mb-6">Dashboard</h1>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <Card>
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-text-light">{stat.label}</p>
                    <p className="text-2xl font-bold mt-1">{stat.value}</p>
                  </div>
                  <div className={`w-11 h-11 rounded-lg bg-warm flex items-center justify-center ${stat.color}`}>
                    <stat.icon className="w-5 h-5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recent Bookings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {bookings.slice(0, 6).map((b) => (
                <div key={b.id} className="flex items-center justify-between py-2.5 border-b border-warm-dark last:border-0">
                  <div>
                    <p className="font-medium text-sm">{b.clientName}</p>
                    <p className="text-xs text-text-light">{b.className} — {b.dogName}</p>
                  </div>
                  <Badge variant={b.status === "confirmed" ? "success" : b.status === "pending" ? "warm" : "destructive"}>
                    {b.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recent Payments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {payments.slice(0, 6).map((p) => (
                <div key={p.id} className="flex items-center justify-between py-2.5 border-b border-warm-dark last:border-0">
                  <div>
                    <p className="font-medium text-sm">{p.clientName}</p>
                    <p className="text-xs text-text-light">{p.className} — {formatDate(p.date)}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-sm">{formatCurrency(p.amount)}</p>
                    <Badge variant={p.status === "completed" ? "success" : p.status === "pending" ? "warm" : "destructive"} className="text-xs">
                      {p.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
