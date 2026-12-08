import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { Card, CardHeader, CardContent } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import toast from 'react-hot-toast';
import emailjs from '@emailjs/browser';

export const ContactPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const templateParams = {
      name: name,
      email: email,
      message: phone ? `${message}\n\n(Customer Phone: ${phone})` : message,
      title: 'FreshMart Store Contact',
      time: new Date().toLocaleString(),
    };

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_l69s2si';
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_kbn84hi';
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'ZaYIwtWu8LV2Zn5bM';

    emailjs.send(serviceId, templateId, templateParams, publicKey)
      .then(
        () => {
          setLoading(false);
          toast.success('Thank you! Your message has been sent to FreshMart.');
          setName('');
          setEmail('');
          setPhone('');
          setMessage('');
        },
        (err) => {
          setLoading(false);
          console.error('EmailJS Error:', err);
          if (publicKey === 'your_public_key') {
            toast.success('Demo Mode: Message captured! (Configure EmailJS keys in .env to send real emails)');
            setName('');
            setEmail('');
            setPhone('');
            setMessage('');
          } else {
            toast.error('Failed to send message. Please try again later.');
          }
        }
      );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 select-none animate-fade-in text-left">
      
      {/* Page Title */}
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight font-sans">Contact FreshMart</h1>
        <p className="text-sm text-slate-500 mt-1">We are here to help. Send us feedback or inquire about products.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Contact Info blocks */}
        <div className="space-y-6">
          <Card hoverEffect className="p-6 flex items-start space-x-4">
            <MapPin className="h-6 w-6 text-customer-primary shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-slate-800 text-sm mb-1">Store Location</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                742 Evergreen Terrace, Austin, TX 78704 (Visit our storefront for the best deals!)
              </p>
            </div>
          </Card>

          <Card hoverEffect className="p-6 flex items-start space-x-4">
            <Phone className="h-6 w-6 text-customer-primary shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-slate-800 text-sm mb-1">Phone & Support</h4>
              <p className="text-xs text-slate-500 mb-0.5">Telephone: +1 (512) 555-0198</p>
              <p className="text-xs text-slate-500">Customer Support: +1 (512) 555-0142</p>
            </div>
          </Card>

          <Card hoverEffect className="p-6 flex items-start space-x-4">
            <Mail className="h-6 w-6 text-customer-primary shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-slate-800 text-sm mb-1">Email Address</h4>
              <p className="text-xs text-slate-500">hello@freshmartaustin.com</p>
            </div>
          </Card>

          <Card hoverEffect className="p-6 flex items-start space-x-4">
            <Clock className="h-6 w-6 text-customer-primary shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-slate-800 text-sm mb-1">Business Timings</h4>
              <p className="text-xs text-slate-500 mb-0.5">Mon–Sat: 8:00 AM – 9:00 PM CST</p>
              <p className="text-xs text-slate-500">Sunday: 9:00 AM – 7:00 PM CST</p>
            </div>
          </Card>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2">
          <Card className="shadow-sm">
            <CardHeader className="flex justify-between items-center">
              <span className="font-bold text-slate-800 text-base">Send Us a Message</span>
              <span className="text-xs text-slate-400">Response within 24 hours</span>
            </CardHeader>
            <CardContent className="pt-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Name"
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                  <Input
                    label="Email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <Input
                  label="Phone (optional)"
                  type="tel"
                  placeholder="e.g. (512) 555-0198"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />

                <div className="w-full">
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-2 text-slate-700">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 placeholder-slate-400 focus:border-customer-primary focus:ring-2 focus:ring-customer-primary/20 text-sm transition-all focus:outline-none"
                    placeholder="Write your feedback, questions, or product requests..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  />
                </div>

                <div className="pt-2 flex justify-end">
                  <Button
                    type="submit"
                    loading={loading}
                    className="bg-customer-primary hover:bg-customer-primaryDark text-white font-bold px-6 py-2.5 rounded-xl hover:shadow-md"
                  >
                    <span>Send Message</span>
                    <Send className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

      </div>

      {/* Shopping Steps section */}
      <div className="mt-12">
        <Card className="p-8 text-center space-y-6 bg-gradient-to-br from-green-50/50 via-white to-amber-50/50 border border-slate-150">
          <div className="max-w-xl mx-auto space-y-2">
            <h3 className="font-extrabold text-slate-800 text-lg">Visit Our Store</h3>
            <p className="text-xs text-slate-500">Experience premium customer service and see our selection in person.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="space-y-1">
              <span className="text-sm font-bold text-slate-800">1. Fresh Daily Sourcing</span>
              <p className="text-xs text-slate-500">We stock crisp produce, organic fruits, and dairy from certified local suppliers every morning.</p>
            </div>
            <div className="space-y-1">
              <span className="text-sm font-bold text-slate-800">2. Convenient Pickup</span>
              <p className="text-xs text-slate-500">Browse our products catalog online and call us to pre-pack your items for curbside pickup.</p>
            </div>
            <div className="space-y-1">
              <span className="text-sm font-bold text-slate-800">3. Friendly Service</span>
              <p className="text-xs text-slate-500">Meet our local store staff in Austin, Texas, and check out with quick, hassle-free service.</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
export default ContactPage;
