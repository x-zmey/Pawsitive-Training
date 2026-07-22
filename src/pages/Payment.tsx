import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CreditCard, Lock, CheckCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { getBookings, createPayment, type Booking } from "@/lib/api";
import { formatCurrency } from "@/lib/utils";
import { toast } from "sonner";
import { Link } from "react-router-dom";

const CLASS_PRICES: Record<string, number> = {
  c1: 195, c2: 275, c3: 325, c4: 395, c5: 475,
  c6: 175, c7: 225, c8: 195, c9: 125, c10: 295,
};

const schema = z.object({
  bookingId: z.string().min(1, "Please select a booking"),
  cardName: z.string().min(2, "Cardholder name is required"),
  cardNumber: z.string().min(16, "Enter a valid card number").max(19),
  expiry: z.string().regex(/^\d{2}\/\d{2}$/, "Use MM/YY format"),
  cvv: z.string().min(3, "CVV required").max(4),
});

type FormData = z.infer<typeof schema>;

export function Payment() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  const { register, handleSubmit, formState: { errors }, watch } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const watchedBooking = watch("bookingId");

  useEffect(() => {
    getBookings().then((b) => {
      const pending = b.filter((bk) => bk.status === "pending" || bk.status === "confirmed");
      setBookings(pending);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (watchedBooking) {
      setSelectedBooking(bookings.find((b) => b.id === watchedBooking) ?? null);
    }
  }, [watchedBooking, bookings]);

  const onSubmit = async (data: FormData) => {
    setSubmitting(true);
    try {
      const booking = bookings.find((b) => b.id === data.bookingId);
      if (!booking) throw new Error("Booking not found");

      await createPayment({
        bookingId: booking.id,
        clientName: booking.clientName,
        className: booking.className,
        amount: CLASS_PRICES[booking.classId] || 195,
        date: new Date().toISOString().split("T")[0],
        method: "credit_card",
        status: "completed",
        last4: data.cardNumber.slice(-4),
      });

      toast.success("Payment processed successfully!");
      setCompleted(true);
    } catch {
      toast.error("Payment failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="bg-gradient-to-br from-primary-dark to-primary py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center text-white">
            <Badge variant="secondary" className="mb-4">
              <CreditCard className="w-3.5 h-3.5 mr-1.5" />Payment
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Secure Payment</h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              Complete your booking with our secure payment system.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-lg mx-auto px-4 sm:px-6 lg:px-8">
          {completed ? (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
              <Card className="text-center">
                <CardContent className="p-10">
                  <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-5">
                    <CheckCircle className="w-8 h-8 text-success" />
                  </div>
                  <h2 className="font-heading text-2xl font-bold text-primary mb-3">Payment Confirmed!</h2>
                  <p className="text-text-light mb-6">
                    Your payment has been processed. You'll receive a receipt and class details via email.
                  </p>
                  <Link to="/classes">
                    <Button>Browse More Classes</Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl text-primary">
                  <Lock className="w-5 h-5" /> Payment Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="space-y-4">
                    {[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-10 w-full" />)}
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Select Booking *</label>
                      <Select {...register("bookingId")}>
                        <option value="">Choose a booking</option>
                        {bookings.map((b) => (
                          <option key={b.id} value={b.id}>
                            {b.className} — {b.dogName} ({b.clientName})
                          </option>
                        ))}
                      </Select>
                      {errors.bookingId && <p className="text-danger text-xs mt-1">{errors.bookingId.message}</p>}
                    </div>

                    {selectedBooking && (
                      <div className="bg-warm rounded-lg p-4 text-sm">
                        <div className="flex justify-between mb-1">
                          <span className="text-text-light">Class</span>
                          <span className="font-medium">{selectedBooking.className}</span>
                        </div>
                        <div className="flex justify-between mb-1">
                          <span className="text-text-light">Dog</span>
                          <span className="font-medium">{selectedBooking.dogName}</span>
                        </div>
                        <div className="flex justify-between pt-2 border-t border-warm-dark mt-2">
                          <span className="font-medium">Total</span>
                          <span className="font-bold text-primary text-lg">
                            {formatCurrency(CLASS_PRICES[selectedBooking.classId] || 195)}
                          </span>
                        </div>
                      </div>
                    )}

                    <div>
                      <label className="block text-sm font-medium mb-1.5">Cardholder Name *</label>
                      <Input {...register("cardName")} placeholder="Jane Smith" />
                      {errors.cardName && <p className="text-danger text-xs mt-1">{errors.cardName.message}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1.5">Card Number *</label>
                      <Input {...register("cardNumber")} placeholder="4242 4242 4242 4242" maxLength={19} />
                      {errors.cardNumber && <p className="text-danger text-xs mt-1">{errors.cardNumber.message}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-1.5">Expiry *</label>
                        <Input {...register("expiry")} placeholder="MM/YY" maxLength={5} />
                        {errors.expiry && <p className="text-danger text-xs mt-1">{errors.expiry.message}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1.5">CVV *</label>
                        <Input {...register("cvv")} placeholder="123" maxLength={4} type="password" />
                        {errors.cvv && <p className="text-danger text-xs mt-1">{errors.cvv.message}</p>}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-text-light bg-warm rounded-lg p-3">
                      <Lock className="w-3.5 h-3.5 shrink-0" />
                      <span>Your payment information is encrypted and secure. This is a demo — no real charges will be made.</span>
                    </div>

                    <Button type="submit" className="w-full" size="lg" disabled={submitting}>
                      {submitting ? "Processing..." : "Pay Now"}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </section>
    </>
  );
}
