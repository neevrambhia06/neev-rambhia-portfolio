import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 — Not Found",
  description: "The requested path could not be found.",
};

export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1} className="outline-none min-h-screen bg-bg flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20 pointer-events-none" />
      
      <div className="relative z-10 flex flex-col items-center">
        <h1 className="text-[120px] md:text-[200px] font-heading font-black text-border leading-none tracking-tighter mb-4 select-none">
          404
        </h1>
        <h2 className="text-2xl md:text-3xl font-heading font-medium text-text-primary mb-6">
          Path Not Found
        </h2>
        <p className="text-text-secondary text-lg mb-12 max-w-md mx-auto">
          The requested system route does not exist. You may have mistyped the address or the page may have moved.
        </p>
        
        <Link 
          href="/"
          className="bg-primary hover:bg-primary-hover text-white font-mono text-sm tracking-widest uppercase px-8 py-4 rounded-md transition-colors inline-flex items-center gap-2 group"
        >
          Return to Foundation
        </Link>
      </div>
    </main>
  );
}