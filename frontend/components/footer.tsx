'use client';

import { Mail, Phone, MapPin, Heart, Share2, MessageSquare, Bookmark } from 'lucide-react';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-100 mt-20">
      {/* Newsletter Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-lg">
            <h3 className="text-2xl font-bold mb-2">Subscribe to Our Newsletter</h3>
            <p className="text-sm mb-4 opacity-90">Get the latest deals and updates delivered to your inbox.</p>
            <div className="flex gap-2">
              <Input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-white text-slate-900 border-0"
              />
              <Button className="bg-white text-blue-600 hover:bg-slate-100">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* About */}
          <div>
            <h4 className="text-lg font-bold mb-4">TechStore</h4>
            <p className="text-sm text-slate-400 mb-4">
              Your one-stop destination for premium electronics and tech gadgets. We offer the latest technology at unbeatable prices.
            </p>
            <div className="flex gap-3">
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Heart className="size-5" />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Share2 className="size-5" />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                <MessageSquare className="size-5" />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Bookmark className="size-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-slate-400 hover:text-blue-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/" className="text-slate-400 hover:text-blue-400 transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/" className="text-slate-400 hover:text-blue-400 transition-colors">
                  Electronics
                </Link>
              </li>
              <li>
                <Link href="/" className="text-slate-400 hover:text-blue-400 transition-colors">
                  Deals
                </Link>
              </li>
              <li>
                <Link href="/" className="text-slate-400 hover:text-blue-400 transition-colors">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-lg font-bold mb-4">Customer Service</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/contact" className="text-slate-400 hover:text-blue-400 transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="text-slate-400 hover:text-blue-400 transition-colors">
                  Shipping Info
                </Link>
              </li>
              <li>
                <Link href="/returns" className="text-slate-400 hover:text-blue-400 transition-colors">
                  Returns & Exchange
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-slate-400 hover:text-blue-400 transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="#" className="text-slate-400 hover:text-blue-400 transition-colors">
                  Track Order
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-4">Contact Info</h4>
            <div className="space-y-3 text-sm">
              <div className="flex gap-3 items-start">
                <MapPin className="size-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span className="text-slate-400">123 Tech Street, Silicon Valley, CA 94025</span>
              </div>
              <div className="flex gap-3 items-center">
                <Phone className="size-5 text-blue-400 flex-shrink-0" />
                <a href="tel:+14155551234" className="text-slate-400 hover:text-blue-400 transition-colors">
                  +1 (415) 555-1234
                </a>
              </div>
              <div className="flex gap-3 items-center">
                <Mail className="size-5 text-blue-400 flex-shrink-0" />
                <a href="mailto:support@techstore.com" className="text-slate-400 hover:text-blue-400 transition-colors">
                  support@techstore.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-700 pt-8 mb-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-slate-400 mb-8">
            <div className="flex gap-2 items-center">
              <div className="w-10 h-10 bg-slate-800 rounded flex items-center justify-center">
                <span>🚚</span>
              </div>
              <div>
                <p className="font-semibold text-slate-100">Free Shipping</p>
                <p className="text-xs">Over $100 orders</p>
              </div>
            </div>
            <div className="flex gap-2 items-center">
              <div className="w-10 h-10 bg-slate-800 rounded flex items-center justify-center">
                <span>🔒</span>
              </div>
              <div>
                <p className="font-semibold text-slate-100">Secure Payment</p>
                <p className="text-xs">100% safe</p>
              </div>
            </div>
            <div className="flex gap-2 items-center">
              <div className="w-10 h-10 bg-slate-800 rounded flex items-center justify-center">
                <span>↩️</span>
              </div>
              <div>
                <p className="font-semibold text-slate-100">Easy Returns</p>
                <p className="text-xs">30-day policy</p>
              </div>
            </div>
            <div className="flex gap-2 items-center">
              <div className="w-10 h-10 bg-slate-800 rounded flex items-center justify-center">
                <span>🎯</span>
              </div>
              <div>
                <p className="font-semibold text-slate-100">24/7 Support</p>
                <p className="text-xs">Dedicated team</p>
              </div>
            </div>
          </div>
        </div>

        {/* Legal & Copyright */}
        <div className="border-t border-slate-700 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-400">
          <div className="order-2 md:order-1">
            <p>&copy; 2024 TechStore. All rights reserved.</p>
          </div>
          <div className="flex gap-6 order-1 md:order-2">
            <Link href="#" className="hover:text-blue-400 transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-blue-400 transition-colors">
              Terms of Service
            </Link>
            <Link href="#" className="hover:text-blue-400 transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
