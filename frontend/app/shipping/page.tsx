'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Truck, ShieldCheck, Clock, MapPin, BadgePercent, MessageSquare } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function ShippingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-12">
        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4 bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent">
            Shipping Information
          </h1>
          <p className="text-muted-foreground text-lg">
            Everything you need to know about our shipping policies, delivery timelines, tracking services, and rates.
          </p>
        </div>

        {/* Highlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">
          <Card className="bg-card border-border shadow-sm">
            <CardContent className="p-6 flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-blue-500/10 text-blue-500 rounded-full flex items-center justify-center mb-4">
                <Truck className="size-6" />
              </div>
              <h3 className="font-bold text-lg mb-2">Fast Delivery</h3>
              <p className="text-sm text-muted-foreground">
                We deliver nationwide using reliable courier services to ensure your tech gadgets arrive safely and quickly.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border shadow-sm">
            <CardContent className="p-6 flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-indigo-500/10 text-indigo-500 rounded-full flex items-center justify-center mb-4">
                <BadgePercent className="size-6" />
              </div>
              <h3 className="font-bold text-lg mb-2">Free Shipping</h3>
              <p className="text-sm text-muted-foreground">
                Enjoy free standard shipping on all orders over $100. No coupon code or hidden terms required.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border shadow-sm">
            <CardContent className="p-6 flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-purple-500/10 text-purple-500 rounded-full flex items-center justify-center mb-4">
                <Clock className="size-6" />
              </div>
              <h3 className="font-bold text-lg mb-2">Quick Dispatch</h3>
              <p className="text-sm text-muted-foreground">
                All in-stock products are processed and dispatched within 24 to 48 hours of order confirmation.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Shipping Info Table */}
        <div className="max-w-4xl mx-auto mb-16">
          <h2 className="text-2xl font-bold mb-6 text-center md:text-left">Shipping Methods & Rates</h2>
          <div className="bg-card border border-border rounded-xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border bg-muted/40 text-sm font-semibold">
                    <th className="py-4 px-6">Shipping Method</th>
                    <th className="py-4 px-6">Estimated Delivery</th>
                    <th className="py-4 px-6">Cost (Orders under $100)</th>
                    <th className="py-4 px-6">Cost (Orders over $100)</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  <tr className="border-b border-border hover:bg-muted/10">
                    <td className="py-4 px-6 font-medium">Standard Shipping</td>
                    <td className="py-4 px-6 text-muted-foreground">3 - 5 Business Days</td>
                    <td className="py-4 px-6 text-primary font-semibold">$5.99</td>
                    <td className="py-4 px-6 text-green-500 font-bold">FREE</td>
                  </tr>
                  <tr className="border-b border-border hover:bg-muted/10">
                    <td className="py-4 px-6 font-medium">Express Courier</td>
                    <td className="py-4 px-6 text-muted-foreground">1 - 2 Business Days</td>
                    <td className="py-4 px-6 text-primary font-semibold">$12.99</td>
                    <td className="py-4 px-6 text-primary font-semibold">$7.99</td>
                  </tr>
                  <tr className="hover:bg-muted/10">
                    <td className="py-4 px-6 font-medium">Same-Day Delivery (Local)</td>
                    <td className="py-4 px-6 text-muted-foreground">Within 24 Hours</td>
                    <td className="py-4 px-6 text-primary font-semibold">$19.99</td>
                    <td className="py-4 px-6 text-primary font-semibold">$14.99</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Detailed Guidelines */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Dispatch Policy */}
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
              <ShieldCheck className="text-blue-500 size-5" /> Dispatch & Processing
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Orders placed before 2:00 PM on business days are processed and dispatched on the same day. Orders placed on weekends or public holidays will be dispatched on the next working day. You will receive a shipment confirmation email containing your unique tracking number as soon as your order leaves our warehouse.
            </p>
          </div>

          {/* Location Delivery Info */}
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
              <MapPin className="text-indigo-500 size-5" /> Delivery Coverage
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              We deliver to all cities and regions nationwide. For remote or rural addresses, delivery may take an additional 1 to 2 business days. If our courier partners encounter issues reaching your destination, our support desk will contact you immediately to coordinate alternative arrangements.
            </p>
          </div>
        </div>

        {/* Customer Support Info Banner */}
        <div className="max-w-4xl mx-auto mt-12 bg-muted/40 border border-border rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 text-primary rounded-full flex items-center justify-center flex-shrink-0">
              <MessageSquare className="size-5" />
            </div>
            <div>
              <h4 className="font-semibold text-sm">Need help tracking your shipment?</h4>
              <p className="text-xs text-muted-foreground">Our support team is available 24/7 to resolve shipping delays.</p>
            </div>
          </div>
          <a href="/contact">
            <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-xs font-semibold hover:bg-primary/90 transition-colors">
              Contact Support
            </button>
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}
