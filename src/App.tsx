import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Toaster } from "sonner";
import { Layout } from "@/components/layout/Layout";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { Home } from "@/pages/Home";
import { About } from "@/pages/About";
import { ClassesList, ClassDetail } from "@/pages/Classes";
import { SuccessStories } from "@/pages/SuccessStories";
import { Schedule } from "@/pages/Schedule";
import { Payment } from "@/pages/Payment";
import { BlogList } from "@/pages/blog/BlogList";
import { BlogPostPage } from "@/pages/blog/BlogPost";
import { AdminLogin } from "@/pages/admin/Login";
import { Dashboard } from "@/pages/admin/Dashboard";
import { AdminBookings } from "@/pages/admin/AdminBookings";
import { AdminPayments } from "@/pages/admin/AdminPayments";
import { AdminBlog } from "@/pages/admin/AdminBlog";
import { NotFound } from "@/pages/NotFound";
import { useEffect } from "react";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Toaster position="top-right" richColors />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/classes" element={<ClassesList />} />
          <Route path="/classes/:slug" element={<ClassDetail />} />
          <Route path="/success-stories" element={<SuccessStories />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/blog" element={<BlogList />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        <Route path="/admin/login" element={<AdminLogin />} />
        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<Dashboard />} />
          <Route path="/admin/bookings" element={<AdminBookings />} />
          <Route path="/admin/payments" element={<AdminPayments />} />
          <Route path="/admin/blog" element={<AdminBlog />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
