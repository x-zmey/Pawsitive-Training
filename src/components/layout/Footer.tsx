import { Link } from "react-router-dom";
import { PawPrint, Mail, Phone, MapPin, Globe, Camera, Video } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <PawPrint className="w-7 h-7 text-secondary" />
              <span className="font-heading text-xl font-bold">
                Pawsitive<span className="text-secondary"> Training</span>
              </span>
            </Link>
            <p className="text-white/70 text-sm leading-relaxed">
              Fear-free dog training for pets and competition dogs. Building confidence, one paw at a time.
            </p>
            <div className="flex gap-3 mt-5">
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary transition-colors" aria-label="Facebook">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary transition-colors" aria-label="Instagram">
                <Camera className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary transition-colors" aria-label="YouTube">
                <Video className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { to: "/about", label: "About Us" },
                { to: "/classes", label: "Our Classes" },
                { to: "/success-stories", label: "Success Stories" },
                { to: "/blog", label: "Blog" },
                { to: "/schedule", label: "Book a Class" },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-white/70 hover:text-secondary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Programs</h4>
            <ul className="space-y-2.5">
              {["Puppy Training", "Pet Obedience", "Competition Obedience", "Reactive Dog Support", "Nose Work", "Private Sessions"].map((item) => (
                <li key={item}>
                  <Link to="/classes" className="text-sm text-white/70 hover:text-secondary transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-secondary shrink-0" />
                <span className="text-sm text-white/70">742 Meadow Lane, Portland, OR 97201</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-secondary shrink-0" />
                <span className="text-sm text-white/70">(503) 555-0147</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-secondary shrink-0" />
                <span className="text-sm text-white/70">hello@pawsitivetraining.com</span>
              </li>
            </ul>
            <div className="mt-5 p-3 rounded-lg bg-white/10 text-sm">
              <p className="font-medium text-secondary">Training Hours</p>
              <p className="text-white/70 mt-1">Mon-Fri: 9 AM - 8 PM</p>
              <p className="text-white/70">Sat-Sun: 9 AM - 4 PM</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-white/50">&copy; 2026 Pawsitive Training. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-white/50 hover:text-white/80 transition-colors">Privacy Policy</a>
            <a href="#" className="text-sm text-white/50 hover:text-white/80 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
