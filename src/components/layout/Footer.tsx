import { Link } from 'react-router-dom';
import { ShoppingBag, Phone, Mail, MapPin, Clock, Sparkles } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* Logo & Store Story */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2 text-white font-bold text-xl">
              <div className="bg-customer-primary p-1.5 rounded-lg">
                <ShoppingBag className="h-5 w-5 text-white" />
              </div>
              <span className="font-extrabold tracking-tight font-sans">
                Fresh<span className="text-customer-primary">Mart</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Your premium neighborhood grocery store in Austin, Texas. We offer farm-fresh organic dairy, local produce, artisan bread, and daily pantry essentials directly to our local community.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-sm font-bold tracking-wider uppercase mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-customer-primary transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-customer-primary transition-colors">Browse Products</Link>
              </li>
              <li>
                <Link to="/promotions" className="hover:text-customer-primary transition-colors">Deals & Offers</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-customer-primary transition-colors">Our Story</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-customer-primary transition-colors">Get in Touch</Link>
              </li>
            </ul>
          </div>

          {/* Store Contacts */}
          <div>
            <h4 className="text-white text-sm font-bold tracking-wider uppercase mb-4">Contact Info</h4>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start space-x-2.5">
                <MapPin className="h-5 w-5 text-customer-primary shrink-0" />
                <span>742 Evergreen Terrace, Austin, TX 78704</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="h-4 w-4 text-customer-primary shrink-0" />
                <span>+1 (512) 555-0198</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="h-4 w-4 text-customer-primary shrink-0" />
                <span>hello@freshmartaustin.com</span>
              </li>
            </ul>
          </div>

          {/* Timings */}
          <div>
            <h4 className="text-white text-sm font-bold tracking-wider uppercase mb-4">Store Timings</h4>
            <div className="flex space-x-2.5 text-sm">
              <Clock className="h-5 w-5 text-customer-primary shrink-0 mt-0.5" />
              <div className="space-y-2">
                <div>
                  <span className="font-semibold block text-white text-xs">Mon–Sat:</span>
                  <span>8:00 AM – 9:00 PM CST</span>
                </div>
                <div>
                  <span className="font-semibold block text-white text-xs">Sunday:</span>
                  <span>9:00 AM – 7:00 PM CST</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} FreshMart Grocery. All Rights Reserved.</p>

          {/* Made by NexGen badge */}
          <div className="flex items-center space-x-1.5 bg-slate-800 border border-slate-700 px-3 py-1.5 rounded-full">
            <Sparkles className="h-3 w-3 text-customer-primary" />
            <span className="text-slate-400 font-medium">Powered by <span className="text-white font-bold">NexGen</span></span>
          </div>

          <div className="flex space-x-6">
            <Link to="/login" className="hover:text-slate-300 transition-colors">Owner Portal</Link>
            <span>·</span>
            <span>Austin, Texas</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
