'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { RotateCcw, PackageCheck, Truck, ClipboardList, RefreshCw, HelpCircle, Clock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function ReturnsPage() {
  const steps = [
    {
      icon: <ClipboardList className="size-6 text-blue-500" />,
      title: '1. Request Return',
      desc: 'Submit a return request via our Contact page or email us at support@techstore.com with your Order Number and details.',
    },
    {
      icon: <PackageCheck className="size-6 text-indigo-500" />,
      title: '2. Pack Items',
      desc: 'Carefully pack the items in their original packaging, ensuring all booklets, accessories, and tags are included.',
    },
    {
      icon: <Truck className="size-6 text-purple-500" />,
      title: '3. Drop Off / Ship',
      desc: 'Drop off the package at our designated return hub or ship it back using a registered courier service.',
    },
    {
      icon: <RefreshCw className="size-6 text-green-500" />,
      title: '4. Inspection & Refund',
      desc: 'Once received, our team inspects the items. Approved returns are refunded to your original payment method in 3-5 days.',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-12">
        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4 bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent">
            Returns & Exchange
          </h1>
          <p className="text-muted-foreground text-lg">
            We offer a hassle-free 30-day return policy. If you are not entirely satisfied with your purchase, we are here to help.
          </p>
        </div>

        {/* Highlight Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-16">
          <Card className="bg-card border-border shadow-sm">
            <CardContent className="p-6 flex gap-4 items-start">
              <div className="w-12 h-12 bg-blue-500/10 text-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                <RotateCcw className="size-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">30-Day Money Back Guarantee</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  You can return any product within 30 days of delivery for a full refund or exchange. No questions asked.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border shadow-sm">
            <CardContent className="p-6 flex gap-4 items-start">
              <div className="w-12 h-12 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                <RefreshCw className="size-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Easy & Free Exchanges</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Ordered the wrong size or color? Exchange it for free! We will ship the replacement unit at no extra charge.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Visual Return Timeline/Wizard */}
        <div className="max-w-4xl mx-auto mb-16">
          <h2 className="text-2xl font-bold mb-8 text-center">How to Return an Item</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center text-center relative">
                {/* Step Circle */}
                <div className="w-14 h-14 bg-card border-2 border-border rounded-full flex items-center justify-center shadow-sm mb-4 relative z-10 hover:border-primary transition-colors">
                  {step.icon}
                </div>
                <h3 className="font-semibold text-base mb-2">{step.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed px-2">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Eligibility Details */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-border pt-12">
          {/* Return Eligibility */}
          <div>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <PackageCheck className="text-blue-500 size-5" /> Return Conditions
            </h3>
            <ul className="space-y-3 text-sm text-muted-foreground list-disc pl-5 leading-relaxed">
              <li>Products must be in their original packaging with all protective stickers intact.</li>
              <li>All manuals, accessories, chargers, and boxes must be included and undamaged.</li>
              <li>The original purchase invoice or order slip must accompany the product.</li>
              <li>Products with signs of physical damage, water contact, or modification are ineligible.</li>
            </ul>
          </div>

          {/* Refund Timelines */}
          <div>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Clock className="text-indigo-500 size-5" /> Refund Processing
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              Once our technicians inspect the product at our warehouse, your refund will be authorized. Credit card and bank transfer refunds typically take 3 to 5 business days to reflect in your account. Alternatively, you can choose Store Credit for instant checkout on your next purchase.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Please note that shipping charges are non-refundable unless the return is due to a product defect or shipping mistake on our end.
            </p>
          </div>
        </div>

        {/* FAQ Redirection Banner */}
        <div className="max-w-4xl mx-auto mt-16 bg-muted/40 border border-border rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 text-primary rounded-full flex items-center justify-center flex-shrink-0">
              <HelpCircle className="size-5" />
            </div>
            <div>
              <h4 className="font-semibold text-sm">Have more specific questions?</h4>
              <p className="text-xs text-muted-foreground">Check our Returns FAQ for details on electronics warranties.</p>
            </div>
          </div>
          <a href="/faq">
            <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-xs font-semibold hover:bg-primary/90 transition-colors">
              Read FAQs
            </button>
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}
