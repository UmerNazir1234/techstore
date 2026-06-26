'use client';

import { Search, ShoppingCart, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCart } from '@/lib/store';
import Link from 'next/link';
import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

function SearchInput({
  className,
  autoFocus,
  onSubmitSuccess,
  onBlur,
}: {
  className?: string;
  autoFocus?: boolean;
  onSubmitSuccess?: () => void;
  onBlur?: () => void;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialSearch = searchParams ? searchParams.get('search') || '' : '';
  const [searchVal, setSearchVal] = useState(initialSearch);

  useEffect(() => {
    setSearchVal(searchParams ? searchParams.get('search') || '' : '');
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchVal.trim()) {
      router.push(`/?search=${encodeURIComponent(searchVal.trim())}`);
    } else {
      router.push('/');
    }
    if (onSubmitSuccess) {
      onSubmitSuccess();
    }
  };

  return (
    <form onSubmit={handleSubmit} className={className}>
      <div className="w-full relative">
        <Input
          type="search"
          placeholder="Search products..."
          value={searchVal}
          onChange={(e) => setSearchVal(e.target.value)}
          className="w-full rounded-full bg-slate-700 border-0 text-white placeholder:text-slate-400 pl-4 pr-12 focus:bg-slate-600 transition-colors h-9"
          autoFocus={autoFocus}
          onBlur={onBlur}
        />
        <Button 
          type="submit"
          size="sm" 
          className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full bg-blue-600 hover:bg-blue-700 h-7 w-7 p-0 flex items-center justify-center text-white"
        >
          <Search className="size-4" />
        </Button>
      </div>
    </form>
  );
}

export function Header() {
  const totalItems = useCart((state) => state.getTotalItems());
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const categories = ['All Products', 'Electronics', 'Audio', 'Photography', 'Computers'];

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-slate-900 to-slate-800 text-white shadow-lg">
      <div className="container mx-auto px-4">
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-lg flex items-center justify-center font-bold text-white">
              TS
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              TechStore
            </span>
          </Link>

          {/* Search Bar - Desktop */}
          <Suspense fallback={<div className="hidden lg:flex flex-1 max-w-lg h-9 bg-slate-700 rounded-full animate-pulse" />}>
            <SearchInput className="hidden lg:flex flex-1 max-w-lg" />
          </Suspense>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Search Mobile */}
            {!searchOpen && (
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden text-white hover:bg-slate-700"
                onClick={() => setSearchOpen(true)}
              >
                <Search className="size-5" />
              </Button>
            )}

            {/* Cart */}
            <Link href="/cart">
              <Button 
                variant="ghost" 
                size="icon" 
                className="relative text-white hover:bg-slate-700"
              >
                <ShoppingCart className="size-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </Button>
            </Link>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden text-white hover:bg-slate-700"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Search */}
        {searchOpen && (
          <div className="lg:hidden pb-4">
            <Suspense fallback={<div className="h-9 bg-slate-700 rounded-full animate-pulse" />}>
              <SearchInput 
                autoFocus 
                onBlur={() => setTimeout(() => setSearchOpen(false), 200)} 
                onSubmitSuccess={() => setSearchOpen(false)}
              />
            </Suspense>
          </div>
        )}

        {/* Navigation Bar */}
        <nav className={`${mobileMenuOpen ? 'flex' : 'hidden'} lg:flex flex-col lg:flex-row gap-1 lg:gap-0 pb-4 lg:pb-0`}>
          {categories.map((cat) => (
            <Link
              key={cat}
              href={`/?category=${cat}`}
              className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-700 lg:hover:bg-transparent lg:border-b-2 lg:border-transparent lg:hover:border-blue-400 transition-colors rounded-lg lg:rounded-none"
              onClick={() => setMobileMenuOpen(false)}
            >
              {cat}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
