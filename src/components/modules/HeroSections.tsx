"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { motion } from 'framer-motion'

import airbnb from "@/assets/hero/Group 39908.png";
import booking from "@/assets/hero/Group 39909.png"
import vrbo from "@/assets/hero/Group 39910.png"
import tripAdvisor from "@/assets/hero/Group 39911.png"


const HeroSections = () => {
  const floatVariants = {
    animate: (custom: number) => ({
      y: [-12, 12, -12],
      transition: {
        duration: 4 + custom,
        repeat: Infinity,
        ease: 'easeInOut' as const,
        delay: custom * 0.5,
      },
    }),
  }

  return (
    <section className="relative w-full overflow-hidden ">
      
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right,#e5e7eb 1px,transparent 1px)," +
            "linear-gradient(to bottom,#e5e7eb 1px,transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

  
      <div className="hidden md:block absolute inset-0 pointer-events-none">
        <div className="absolute top-[22%] left-[8%] w-2 h-2 rounded-full bg-indigo-500" />
        <div className="absolute top-[60%] left-[15%] w-2.5 h-2.5 rounded-full bg-red-400" />
        <div className="absolute bottom-[10%] left-[10%] w-1.5 h-1.5 rounded-full bg-yellow-400" />

        <div className="absolute top-[15%] left-[50%] w-2.5 h-2.5 rounded-full bg-emerald-400" />
        <div className="absolute bottom-[10%] left-[50%] w-2.5 h-2.5 rounded-full bg-cyan-400" />

        <div className="absolute top-[38%] right-[12%] w-2 h-2 rounded-full bg-yellow-400" />
        <div className="absolute bottom-[20%] right-[10%] w-1.5 h-1.5 rounded-full bg-blue-800" />
      </div>



      
      <div className="hidden md:block absolute inset-0 pointer-events-none">
 <motion.div
          custom={0}
          variants={floatVariants}
          animate="animate"
          className="absolute top-[20%] left-[18%] lg:left-[22%] -rotate-12"
        >
          <div className="w-20 h-20 bg-white rounded-2xl shadow-xl flex items-center justify-center p-3">
            <Image src={airbnb} alt="airbnb" className="object-contain" />
          </div>
        </motion.div>

     
        <motion.div
          custom={1}
          variants={floatVariants}
          animate="animate"
          className="absolute top-[22%] right-[18%] lg:right-[22%] rotate-12"
        >
          <div className="w-16 h-16 bg-white rounded-2xl shadow-xl flex items-center justify-center p-2">
            <Image src={booking} alt="booking" className="object-contain" />
          </div>
        </motion.div>

        
        <motion.div
          custom={2}
          variants={floatVariants}
          animate="animate"
          className="absolute bottom-[22%] left-[20%] lg:left-[25%] -rotate-[15deg]"
        >
          <div className="w-16 h-16 bg-white rounded-2xl shadow-xl flex items-center justify-center p-2">
            <Image src={vrbo} alt="vrbo" className="object-contain" />
          </div>
        </motion.div>

       
        <motion.div
          custom={3}
          variants={floatVariants}
          animate="animate"
          className="absolute bottom-[18%] right-[20%] lg:right-[25%] rotate-6"
        >
          <div className="w-16 h-16 bg-white rounded-2xl shadow-xl flex items-center justify-center p-2">
            <Image src={tripAdvisor} alt="tripadvisor" className="object-contain" />
          </div>
        </motion.div>

      </div>



      <div
        className="relative mx-auto  flex w-full flex-col items-center px-4 text-center
                   max-w-screen-2xl
                   pt-16 pb-12
                   sm:px-6 sm:pt-20 sm:pb-14
                   lg:px-10 lg:pt-24 lg:pb-16
                   xl:px-16 xl:pt-28 xl:pb-20
                   2xl:px-24 2xl:pt-32 2xl:pb-24 "
      >
        <h1
          className="font-extrabold 
                     text-3xl
                     sm:text-4xl
                     md:text-5xl
                     lg:text-5xl
                     xl:text-6xl
                     2xl:text-7xl"
        >
          Airbnb Assistants For
          <br />
          <span className="">Property Management</span>
        </h1>

        <p
          className="mt-5 max-w-xl 
                     text-sm
                     sm:text-base
                     xl:text-lg xl:max-w-2xl xl:mt-6
                     2xl:text-xl 2xl:max-w-3xl 2xl:mt-8"
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
          tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
          quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
          consequat.
        </p>

        <div
          className="mt-8  items-center gap-3
                     sm:flex-row sm:gap-4
                     xl:mt-10 xl:gap-5
                     2xl:mt-12"
        >
          <Button
            className="gap-2   font-semibold
                       shadow-md  
                       px-4 py-4 text-sm
                       xl:px-6 xl:py-5 xl:text-base
                       2xl:px-8 2xl:py-6 2xl:text-lg"
          >
            Schedule A Meeting
            <ArrowRight className="h-4 w-4 xl:h-5 xl:w-5 2xl:h-6 2xl:w-6" />
          </Button>

          <p
            className=" pt-4 text-sm font-medium  underline underline-offset-4 hover:text-primary
                      
         xl:text-base 2xl:text-lg"
          >
            See Pricing
          </p>
        </div>
      </div>


    </section>
  );
}

export default HeroSections;