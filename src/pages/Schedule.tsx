import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CalendarDays, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { getClasses, createBooking, type DogClass } from "@/lib/api";
import { toast } from "sonner";

const schema = z.object({
  classId: z.string().min(1, "Please select a class"),
  clientName: z.string().min(2, "Name is required"),
  clientEmail: z.string().email("Valid email required"),
  clientPhone: z.string().min(7, "Phone number required"),
  dogName: z.string().min(1, "Dog's name is required"),
  dogBreed: z.string().min(1, "Breed is required"),
  date: z.string().min(1, "Please select a date"),
  time: z.string().min(1, "Please select a time"),
  notes: z.string(),
});

type FormData = z.infer<typeof schema>;

const timeSlots = [
  "9:00 AM", "10:00 AM", "11:00 AM", "1:00 PM", "2:00 PM", "3:00 PM", "5:30 PM", "6:00 PM", "7:00 PM",
];

export function Schedule() {
  const [searchParams] = useSearchParams();
  const [classes, setClasses] = useState<DogClass[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const preselectedClass = searchParams.get("class") || "";

  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { classId: preselectedClass, notes: "" },
  });

  useEffect(() => {
    getClasses().then((c) => { setClasses(c); setLoading(false); });
  }, []);

  const onSubmit = async (data: FormData) => {
    setSubmitting(true);
    try {
      const cls = classes.find((c) => c.id === data.classId);
      await createBooking({
        ...data,
        className: cls?.title || "",
        status: "pending",
      });
      toast.success("Booking submitted! We'll confirm your spot shortly.");
      setSubmitted(true);
      reset();
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  // Generate next 14 days
  const dates: string[] = [];
  for (let i = 1; i <= 14; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    if (d.getDay() !== 0) { // skip Sundays for most classes
      dates.push(d.toISOString().split("T")[0]);
    }
  }

  return (
    <>
      <section className="bg-gradient-to-br from-primary-dark to-primary py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center text-white">
            <Badge variant="secondary" className="mb-4">
              <CalendarDays className="w-3.5 h-3.5 mr-1.5" />Schedule
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Book a Class</h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              Choose your class, pick a date, and we'll take care of the rest.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          {submitted ? (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
              <Card className="text-center">
                <CardContent className="p-10">
                  <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-5">
                    <CalendarDays className="w-8 h-8 text-success" />
                  </div>
                  <h2 className="font-heading text-2xl font-bold text-primary mb-3">Booking Submitted!</h2>
                  <p className="text-text-light mb-6">
                    We've received your booking request. You'll get a confirmation email within 24 hours.
                  </p>
                  <div className="flex gap-4 justify-center">
                    <Button onClick={() => setSubmitted(false)}>Book Another</Button>
                    <Link to="/payment">
                      <Button variant="secondary">Proceed to Payment <ArrowRight className="w-4 h-4 ml-1" /></Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-primary">Booking Details</CardTitle>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="space-y-4">
                    {[1, 2, 3, 4, 5].map((i) => <Skeleton key={i} className="h-10 w-full" />)}
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Class *</label>
                      <Select {...register("classId")}>
                        <option value="">Select a class</option>
                        {classes.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.title} — {c.schedule} ({c.maxDogs - c.enrolled} spots left)
                          </option>
                        ))}
                      </Select>
                      {errors.classId && <p className="text-danger text-xs mt-1">{errors.classId.message}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-1.5">Your Name *</label>
                        <Input {...register("clientName")} placeholder="Jane Smith" />
                        {errors.clientName && <p className="text-danger text-xs mt-1">{errors.clientName.message}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1.5">Email *</label>
                        <Input {...register("clientEmail")} type="email" placeholder="jane@email.com" />
                        {errors.clientEmail && <p className="text-danger text-xs mt-1">{errors.clientEmail.message}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1.5">Phone *</label>
                      <Input {...register("clientPhone")} placeholder="(555) 123-4567" />
                      {errors.clientPhone && <p className="text-danger text-xs mt-1">{errors.clientPhone.message}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-1.5">Dog's Name *</label>
                        <Input {...register("dogName")} placeholder="Buddy" />
                        {errors.dogName && <p className="text-danger text-xs mt-1">{errors.dogName.message}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1.5">Breed *</label>
                        <Input {...register("dogBreed")} placeholder="Golden Retriever" />
                        {errors.dogBreed && <p className="text-danger text-xs mt-1">{errors.dogBreed.message}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-1.5">Preferred Date *</label>
                        <Select {...register("date")}>
                          <option value="">Select a date</option>
                          {dates.map((d) => (
                            <option key={d} value={d}>
                              {new Date(d).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
                            </option>
                          ))}
                        </Select>
                        {errors.date && <p className="text-danger text-xs mt-1">{errors.date.message}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1.5">Preferred Time *</label>
                        <Select {...register("time")}>
                          <option value="">Select a time</option>
                          {timeSlots.map((t) => <option key={t} value={t}>{t}</option>)}
                        </Select>
                        {errors.time && <p className="text-danger text-xs mt-1">{errors.time.message}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1.5">Notes (optional)</label>
                      <Textarea {...register("notes")} placeholder="Any concerns, behavioral notes, or questions..." rows={3} />
                    </div>

                    <Button type="submit" className="w-full" size="lg" disabled={submitting}>
                      {submitting ? "Submitting..." : "Submit Booking Request"}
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
