import { Coffee, Clock, MapPin, Instagram } from "lucide-react";
import coffeeLogoImage from "@/assets/coffee-logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-coffee-900 text-cream-100">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <img
                src={coffeeLogoImage}
                alt="hi_coffee_97km Logo"
                className="h-8 w-8 object-contain"
              />
              <span className="font-heading text-xl font-bold">
                hi_coffee_97km
              </span>
            </div>
            <p className="text-cream-100/80 text-sm leading-relaxed">
              UMKM kopi lokal yang menghadirkan cita rasa autentik dengan kualitas premium. 
              Setiap cangkir adalah komitmen kami untuk kepuasan Anda.
            </p>
            <div className="flex items-center gap-2 text-accent-brand-500">
              <Coffee className="h-4 w-4" />
              <span className="text-sm font-medium">Kopi Segar Setiap Hari</span>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-heading text-lg font-semibold text-accent-brand-500">
              Kontak Kami
            </h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-accent-brand-500 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-cream-100/80">
                  <p>Desa. Gebangan RT/RW 02/02</p>
                  <p>Kec. Tegowanu, Kab. Grobogan</p>
                  <p>Jawa Tengah</p>
                </div>
              </div>
            </div>
          </div>



          {/* Social Media & Newsletter */}
          <div className="space-y-4">
            <h3 className="font-heading text-lg font-semibold text-accent-brand-500">
              Ikuti Kami
            </h3>
            
            {/* Social Links */}
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/hi_coffee_97km"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-coffee-700 rounded-full flex items-center justify-center hover:bg-accent-brand-500 hover:text-coffee-900 transition-smooth"
                aria-label="Instagram hi_coffee_97km"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>


          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-coffee-700">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <div className="text-xs text-cream-100/60">
              © {currentYear} Bitkode ID. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;