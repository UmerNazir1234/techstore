'use client';

import { useState } from 'react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Search, ChevronDown, HelpCircle, ShoppingBag, CreditCard, Truck, RefreshCw } from 'lucide-react';
import { Input } from '@/components/ui/input';

interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState('All');

  const faqCategories = [
    { name: 'All', icon: <HelpCircle className="size-4" /> },
    { name: 'General', icon: <HelpCircle className="size-4" /> },
    { name: 'Orders', icon: <ShoppingBag className="size-4" /> },
    { name: 'Payments', icon: <CreditCard className="size-4" /> },
    { name: 'Shipping', icon: <Truck className="size-4" /> },
    { name: 'Returns', icon: <RefreshCw className="size-4" /> },
  ];

  const faqs: FAQItem[] = [
    {
      id: 'gen-1',
      category: 'General',
      question: 'Are your tech products covered by warranty?',
      answer: 'Yes! All electronics and gadgets sold on TechStore come with a minimum 1-year official brand warranty. For warranty claims, you can visit any authorized brand service center or contact our support team to facilitate the process.',
    },
    {
      id: 'gen-2',
      category: 'General',
      question: 'Do you have physical retail stores?',
      answer: 'Currently, TechStore operates as an exclusive online e-commerce shop, allowing us to cut overhead costs and pass those savings directly onto you as unbeatable discounts. Our warehouse and corporate offices are located in Silicon Valley.',
    },
    {
      id: 'ord-1',
      category: 'Orders',
      question: 'How do I cancel or modify my order?',
      answer: 'You can cancel or modify your order within 2 hours of placing it. Please go to your order confirmation email and click "Manage Order" or contact our support chat instantly. Once an order has been dispatched from our warehouse, it cannot be cancelled or modified.',
    },
    {
      id: 'ord-2',
      category: 'Orders',
      question: 'Can I track my package in real-time?',
      answer: 'Yes! Once your order is dispatched, we send an email and WhatsApp confirmation containing a direct tracking link. You can click that link to view the real-time courier status and estimated delivery time.',
    },
    {
      id: 'pay-1',
      category: 'Payments',
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit/debit cards (Visa, MasterCard, American Express). For local customers, we also support popular mobile wallet transfers like EasyPaisa and JazzCash during the checkout flow.',
    },
    {
      id: 'pay-2',
      category: 'Payments',
      question: 'Is my credit card information secure?',
      answer: 'Absolutely. We use industry-standard SSL encryption and partner with certified payment gateways. Your card details are never stored on our servers and are processed securely through end-to-end tokenization.',
    },
    {
      id: 'ship-1',
      category: 'Shipping',
      question: 'How much does shipping cost?',
      answer: 'Standard shipping is $5.99 for orders under $100, and completely FREE for all orders over $100. Express courier is available for $12.99 ($7.99 for orders over $100). Same-day delivery options are available for local deliveries.',
    },
    {
      id: 'ship-2',
      category: 'Shipping',
      question: 'Do you ship internationally?',
      answer: 'Currently, we only ship nationwide within the country. We are actively working on expanding our logistics to support international shipping in the near future. Stay tuned!',
    },
    {
      id: 'ret-1',
      category: 'Returns',
      question: 'How do I return an item?',
      answer: 'To initiate a return, email us at support@techstore.com or visit our Contact page. Pack the item in its original box, include all accessories and invoice, and ship it back to our returns hub. We will process your refund within 3-5 business days upon receiving the parcel.',
    },
    {
      id: 'ret-2',
      category: 'Returns',
      question: 'What items are non-returnable?',
      answer: 'Non-returnable items include gift cards, downloaded software licenses, items purchased during clearance/mega sales, and products showing clear signs of physical damage, liquid contact, or tampering.',
    },
  ];

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  // Filter FAQs by category and search query
  const filteredFaqs = faqs.filter((faq) => {
    const matchesCategory = activeCategory === 'All' || faq.category === activeCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-12">
        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4 bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent">
            Frequently Asked Questions
          </h1>
          <p className="text-muted-foreground text-lg">
            Find quick answers to common questions about our products, order process, payments, and shipping.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-xl mx-auto mb-10 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground size-5" />
          <Input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search FAQs by keywords..."
            className="w-full pl-11 pr-4 py-6 bg-card border-border text-foreground rounded-xl focus:ring-2 focus:ring-primary shadow-sm"
          />
        </div>

        {/* Category Selector Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 max-w-3xl mx-auto">
          {faqCategories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => {
                setActiveCategory(cat.name);
                setOpenId(null); // Close any open accordion when switching categories
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all border ${
                activeCategory === cat.name
                  ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                  : 'bg-card text-muted-foreground border-border hover:bg-muted/35'
              }`}
            >
              {cat.icon}
              {cat.name}
            </button>
          ))}
        </div>

        {/* Accordion FAQ List */}
        <div className="max-w-2xl mx-auto space-y-4">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-card border border-border rounded-xl overflow-hidden shadow-sm transition-all duration-200"
                >
                  <button
                    onClick={() => toggleAccordion(faq.id)}
                    className="w-full text-left py-4 px-6 flex justify-between items-center gap-4 hover:bg-muted/10 transition-colors"
                  >
                    <span className="font-semibold text-sm text-foreground">{faq.question}</span>
                    <ChevronDown
                      className={`size-4 text-muted-foreground flex-shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  
                  {/* Expandable Panel */}
                  <div
                    className={`transition-all duration-300 ease-in-out overflow-hidden ${
                      isOpen ? 'max-h-60 border-t border-border bg-muted/5' : 'max-h-0'
                    }`}
                  >
                    <div className="py-4 px-6 text-sm text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center py-12 bg-card border border-border rounded-xl">
              <p className="text-muted-foreground text-sm">No FAQs match your search query.</p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
