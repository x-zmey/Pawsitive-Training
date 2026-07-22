import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { getPayments, type Payment } from "@/lib/api";
import { formatCurrency, formatDate } from "@/lib/utils";

export function AdminPayments() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPayments().then((p) => { setPayments(p); setLoading(false); });
  }, []);

  const totalRevenue = payments.filter((p) => p.status === "completed").reduce((sum, p) => sum + p.amount, 0);
  const pendingAmount = payments.filter((p) => p.status === "pending").reduce((sum, p) => sum + p.amount, 0);

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-heading text-2xl md:text-3xl font-bold text-primary mb-6">Payments</h1>
      </motion.div>

      {loading ? (
        <div className="space-y-4">
          <div className="grid sm:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => <Skeleton key={i} className="h-24 rounded-xl" />)}
          </div>
          <Skeleton className="h-[400px] rounded-xl" />
        </div>
      ) : (
        <>
          <div className="grid sm:grid-cols-3 gap-4 mb-8">
            {[
              { label: "Total Revenue", value: formatCurrency(totalRevenue), variant: "success" as const },
              { label: "Pending", value: formatCurrency(pendingAmount), variant: "warm" as const },
              { label: "Transactions", value: payments.length, variant: "default" as const },
            ].map((stat) => (
              <Card key={stat.label}>
                <CardContent className="p-5">
                  <p className="text-sm text-text-light">{stat.label}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Payment History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-warm-dark">
                      <th className="text-left py-3 px-2 font-medium text-text-light">Client</th>
                      <th className="text-left py-3 px-2 font-medium text-text-light">Class</th>
                      <th className="text-left py-3 px-2 font-medium text-text-light">Date</th>
                      <th className="text-left py-3 px-2 font-medium text-text-light">Method</th>
                      <th className="text-right py-3 px-2 font-medium text-text-light">Amount</th>
                      <th className="text-right py-3 px-2 font-medium text-text-light">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payments.map((p) => (
                      <tr key={p.id} className="border-b border-warm-dark last:border-0 hover:bg-warm/50">
                        <td className="py-3 px-2 font-medium">{p.clientName}</td>
                        <td className="py-3 px-2">{p.className}</td>
                        <td className="py-3 px-2">{formatDate(p.date)}</td>
                        <td className="py-3 px-2 capitalize">
                          {p.method.replace("_", " ")}
                          {p.last4 ? ` ****${p.last4}` : ""}
                        </td>
                        <td className="py-3 px-2 text-right font-semibold">{formatCurrency(p.amount)}</td>
                        <td className="py-3 px-2 text-right">
                          <Badge variant={p.status === "completed" ? "success" : p.status === "pending" ? "warm" : "destructive"}>
                            {p.status}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
