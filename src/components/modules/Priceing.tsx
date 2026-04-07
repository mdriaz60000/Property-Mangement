"use client";

import { useState } from "react";
import { Switch } from "@/components/ui/switch";

import { Badge } from "@/components/ui/badge";

import { cn } from "@/lib/utils";
import NMContainer from "../shared/MNContainer";
import arrow from "@/assets/pricing/Arrow 2.png"
import Image from "next/image";
import PricingCard from "../shared/PricingCard";

const plans = [
  {
    name: "Freebie",
    description: "Ideal for individuals who need quick access to basic features.",
    monthlyPrice: 0,
    yearlyPrice: 0,
    highlighted: false,
    features: [
      { text: "20,000+ PNG & SVG graphics", included: true },
      { text: "Access to 100 million stock images", included: true },
      { text: "Upload custom icons and fonts", included: false },
      { text: "Unlimited Sharing", included: false },
      { text: "Upload graphics & video in up to 4k", included: false },
      { text: "Unlimited Projects", included: false },
      { text: "Instant Access to our design system", included: false },
      { text: "Create teams to collaborate on designs", included: false },
    ],
  },
  {
    name: "Professional",
    description: "Ideal for individuals who need advanced features and tools for client work.",
    monthlyPrice: 25,
    yearlyPrice: 19,
    highlighted: true,
    features: [
      { text: "20,000+ PNG & SVG graphics", included: true },
      { text: "Access to 100 million stock images", included: true },
      { text: "Upload custom icons and fonts", included: true },
      { text: "Unlimited Sharing", included: true },
      { text: "Upload graphics & video in up to 4k", included: true },
      { text: "Unlimited Projects", included: true },
      { text: "Instant Access to our design system", included: false },
      { text: "Create teams to collaborate on designs", included: false },
    ],
  },
  {
    name: "Enterprise",
    description: "Ideal for businesses who need personalized services and security for large teams.",
    monthlyPrice: 100,
    yearlyPrice: 75,
    highlighted: false,
    features: [
      { text: "20,000+ PNG & SVG graphics", included: true },
      { text: "Access to 100 million stock images", included: true },
      { text: "Upload custom icons and fonts", included: true },
      { text: "Unlimited Sharing", included: true },
      { text: "Upload graphics & video in up to 4k", included: true },
      { text: "Unlimited Projects", included: true },
      { text: "Instant Access to our design system", included: true },
      { text: "Create teams to collaborate on designs", included: true },
    ],
  },
];

export default function PricingPage() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <div className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="text-center mb-8 sm:mb-10 lg:mb-14">
        <NMContainer
          title={
            <>
              Airbnb Assistant{" "}
              <span className="text-primary">pricing</span>
            </>
          }
          description="Choose a plan that’s right for you"
        />

        {/* Toggle */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-6 relative">
          
          <span className="text-xs sm:text-sm font-medium text-foreground">
            Pay Monthly
          </span>

          <Switch
            checked={isYearly}
            onCheckedChange={setIsYearly}
            className="data-[state=checked]:bg-primary"
          />

          <span
            className={cn(
              "text-xs sm:text-sm font-medium",
              isYearly ? "text-foreground" : "text-muted-foreground"
            )}
          >
            Pay Yearly
          </span>

          {/* Badge + Arrow */}
                 <div className="relative ml-1">                                          <Badge   variant={"outline" } 
                 className=" text-primary  border-none text-xs font-semibold px-2 py-0.5 absolute  top-8 "    >   Save 25%  </Badge>  

                              <Image     src={arrow}     alt="Decorative arrow"     className=" -left-6 -bottom-8 w-12 h-12"   />           
                               </div>
        </div>
      </div>

      {/* Pricing Cards */}
      <div
        className="
          grid 
          grid-cols-1 
          sm:grid-cols-2 
          lg:grid-cols-3 
          gap-4 sm:gap-6 lg:gap-8
          max-w-7xl mx-auto
        "
      >
        {plans.map((plan) => {
          const price = isYearly
            ? plan.yearlyPrice
            : plan.monthlyPrice;

          return (
            <PricingCard
              key={plan.name}
              plan={plan}
            
              cn={cn}
              price={price}
            />
          );
        })}
      </div>
    </div>
  );
}