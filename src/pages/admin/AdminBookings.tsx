import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { getBookings, updateBooking, deleteBooking, type Booking } from "@/lib/api";
import { toast } from "sonner";

export function AdminBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    const b = await getBookings();
    setBookings(b);
    setLoading(false);
  };

  useEffect(() => { fetchBookings(); }, []);

  const handleStatusChange = async (id: string, status: Booking["status"]) => {
    await updateBooking(id, { status });
    toast.success(`Booking ${status}`);
    fetchBookings();
  };

  const handleDelete = async (id: string) => {
    await deleteBooking(id);
    toast.success("Booking deleted");
    fetchBookings();
  };

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-heading text-2xl md:text-3xl font-bold text-primary mb-6">Bookings</h1>
      </motion.div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => <Skeleton key={i} className="h-24 rounded-xl" />)}
        </div>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">All Bookings ({bookings.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-warm-dark">
                    <th className="text-left py-3 px-2 font-medium text-text-light">Client</th>
                    <th className="text-left py-3 px-2 font-medium text-text-light">Class</th>
                    <th className="text-left py-3 px-2 font-medium text-text-light">Dog</th>
                    <th className="text-left py-3 px-2 font-medium text-text-light">Date</th>
                    <th className="text-left py-3 px-2 font-medium text-text-light">Status</th>
                    <th className="text-right py-3 px-2 font-medium text-text-light">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((b) => (
                    <tr key={b.id} className="border-b border-warm-dark last:border-0 hover:bg-warm/50">
                      <td className="py-3 px-2">
                        <p className="font-medium">{b.clientName}</p>
                        <p className="text-xs text-text-light">{b.clientEmail}</p>
                      </td>
                      <td className="py-3 px-2">{b.className}</td>
                      <td className="py-3 px-2">
                        <p>{b.dogName}</p>
                        <p className="text-xs text-text-light">{b.dogBreed}</p>
                      </td>
                      <td className="py-3 px-2">{b.date} {b.time}</td>
                      <td className="py-3 px-2">
                        <Badge variant={b.status === "confirmed" ? "success" : b.status === "pending" ? "warm" : "destructive"}>
                          {b.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-2 text-right">
                        <div className="flex gap-1 justify-end">
                          {b.status === "pending" && (
                            <Button size="sm" variant="default" onClick={() => handleStatusChange(b.id, "confirmed")}>
                              Confirm
                            </Button>
                          )}
                          {b.status !== "cancelled" && (
                            <Button size="sm" variant="ghost" onClick={() => handleStatusChange(b.id, "cancelled")}>
                              Cancel
                            </Button>
                          )}
                          <Button size="sm" variant="destructive" onClick={() => handleDelete(b.id)}>
                            Delete
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
