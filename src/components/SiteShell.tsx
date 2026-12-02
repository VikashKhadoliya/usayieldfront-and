'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

interface SiteShellProps {
  children: React.ReactNode;
  footerDisclaimer?: string;
}

export default function SiteShell({ children, footerDisclaimer }: SiteShellProps) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');

  if (isAdmin) {
    return <main className="min-h-screen">{children}</main>;
  }

  return (
    <>
      <Navbar />
      <main className="flex-grow">{children}</main>
      <Footer footerDisclaimer={footerDisclaimer} />
    </>
  );
}
