'use client';

import { useState } from 'react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { useShopSettings } from '@/lib/store';
import { Mail, Phone, MapPin, Send, MessageSquare, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function ContactPage() {
  const { settings } = useShopSettings();
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert('Please fill in all required fields');
      return;
    }
    // Simulate form submission
    setFormSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-12">
        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4 bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent">
            Contact Us
          </h1>
          <p className="text-muted-foreground text-lg">
            Have any questions, feedback, or business inquiries? Get in touch with our team. We are here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
          {/* Contact Information (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-card border border-border rounded-2xl p-8 shadow-sm">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <MessageSquare className="text-blue-500 size-6" /> Get in Touch
              </h2>
              
              <div className="space-y-6">
                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center text-blue-500 flex-shrink-0">
                    <Phone className="size-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm text-muted-foreground">Phone Number</h3>
                    <p className="text-foreground font-medium mt-1">{settings.phone}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Available Mon-Fri, 9AM - 6PM</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-indigo-500/10 rounded-lg flex items-center justify-center text-indigo-500 flex-shrink-0">
                    <Mail className="size-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm text-muted-foreground">Email Address</h3>
                    <a href={`mailto:${settings.email}`} className="text-foreground hover:text-blue-500 font-medium transition-colors block mt-1">
                      {settings.email}
                    </a>
                    <p className="text-xs text-muted-foreground mt-0.5">We reply within 24 business hours</p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-purple-500/10 rounded-lg flex items-center justify-center text-purple-500 flex-shrink-0">
                    <MapPin className="size-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm text-muted-foreground">Office Address</h3>
                    <p className="text-foreground font-medium mt-1 leading-relaxed">{settings.address}</p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center text-green-500 flex-shrink-0">
                    <Clock className="size-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm text-muted-foreground">Business Hours</h3>
                    <p className="text-foreground font-medium mt-1">Monday - Friday</p>
                    <p className="text-xs text-muted-foreground mt-0.5">09:00 AM - 06:00 PM (GMT+5)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-card border border-border rounded-2xl p-8 shadow-sm h-full">
              {formSubmitted ? (
                <div className="flex flex-col items-center justify-center text-center h-full py-12">
                  <div className="w-16 h-16 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mb-6">
                    <Send className="size-8" />
                  </div>
                  <h2 className="text-2xl font-bold mb-2">Message Sent!</h2>
                  <p className="text-muted-foreground max-w-md">
                    Thank you for reaching out. We have received your message and will get back to you shortly.
                  </p>
                  <Button 
                    className="mt-6" 
                    onClick={() => setFormSubmitted(false)}
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h2 className="text-2xl font-bold mb-2">Send us a Message</h2>
                  <p className="text-sm text-muted-foreground mb-6">
                    Fill out the form below and our customer support team will connect with you.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-muted-foreground mb-2">
                        Your Name <span className="text-destructive">*</span>
                      </label>
                      <Input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="bg-background border-border text-foreground"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-muted-foreground mb-2">
                        Your Email <span className="text-destructive">*</span>
                      </label>
                      <Input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@example.com"
                        className="bg-background border-border text-foreground"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-2">Subject</label>
                    <Input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="How can we help you?"
                      className="bg-background border-border text-foreground"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-2">
                      Message <span className="text-destructive">*</span>
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Type your message here..."
                      className="w-full bg-background border border-border rounded-lg px-3 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none text-sm"
                    />
                  </div>

                  <Button type="submit" className="w-full gap-2">
                    <Send className="size-4" /> Send Message
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
