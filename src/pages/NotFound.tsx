import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { PawPrint, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-md"
      >
        <PawPrint className="w-20 h-20 text-warm-dark mx-auto mb-6" />
        <h1 className="font-heading text-6xl font-bold text-primary mb-2">404</h1>
        <h2 className="font-heading text-2xl font-semibold text-text mb-4">Page Not Found</h2>
        <p className="text-text-light mb-8">
          Looks like this page ran off! Don't worry, even the best-trained dogs wander sometimes.
        </p>
        <Link to="/">
          <Button size="lg">
            <Home className="w-4 h-4 mr-2" /> Back to Home
          </Button>
        </Link>
      </motion.div>
    </div>
  );
}
