"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import logo from "@/assets/hero/2f5eee3e263e92ccbf85484d1eaae48b57a6c35e.png";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Menu, X, ArrowRight } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
  { label: "Resources", href: "/resources" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full  bg-background ">
      
      <div className="mx-auto flex h-[72px] w-full max-w-[1440px] items-center justify-between
        px-4 sm:px-6 lg:px-10 xl:px-16 2xl:max-w-[1600px] 2xl:px-24">

    
        <Link href="/">
          <Image
            src={logo}
            alt="Logo"
            width={110}
            height={40}
            priority
          />
        </Link>

     
        <nav className="hidden md:flex items-center gap-1 lg:gap-2 xl:gap-3">
          {navLinks.map((link) => {
            const active = pathname === link.href;

            return (
              <Link
                key={link.label}
                href={link.href}
                className={cn(
                  "relative px-3 py-2 text-sm font-medium transition-colors",
                  "xl:px-4 xl:text-[15px] 2xl:px-5 2xl:text-base",
                  active
                    ? "text-primary"
                    : "text-foreground hover:text-primary"
                )}
              >
                {link.label}

                {active && (
                  <span className="absolute left-3 right-3 bottom-0 h-[2px] rounded-full bg-primary" />
                )}
              </Link>
            );
          })}
        </nav>

        <Button
          className="hidden md:flex items-center gap-2  px-4 py-4 text-sm font-semibold
          xl:px-6 xl:py-5 xl:text-base 2xl:px-8 2xl:py-6 2xl:text-lg "
        >
          Schedule A Meeting
          <ArrowRight className="h-4 w-4" />
        </Button>

        
        <button
          className="md:hidden p-2"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t bg-background px-4 pb-5">
          <nav className="flex flex-col gap-1 pt-3">
            {navLinks.map((link) => {
              const active = pathname === link.href;

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-md px-3 py-2.5 text-sm font-medium",
                    active
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-muted"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <Button className="mt-4 w-full gap-2">
            Schedule A Meeting <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      )}
    </header>
  );
}