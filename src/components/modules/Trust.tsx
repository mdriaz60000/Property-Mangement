import airbnb from "@/assets/trust/Group 39931.svg";
import a from "@/assets/trust/Group 39932.svg"
import b from "@/assets/trust/Clip path group (1).svg"
import c from "@/assets/trust/Clip path group.svg"
import d from "@/assets/trust/Group (1).svg"
import e from "@/assets/trust/Group.svg"
import f from "@/assets/trust/layer1.svg"


const logos = [
  { src: airbnb, alt: "airbnb" },
  { src: a, alt: "booking" },
  { src: b, alt: "vrbo" },
  { src: c, alt: "tripadvisor" },
  { src: d, alt: "agoda" },
  { src: e, alt: "expedia" },
  { src: f, alt: "home to go" },
];

import Image from "next/image";

const Trust = () => {
  return (
    <section className="w-full  py-10">
      
      <div className="  ">

      
        <p className="text-center xl:text-2xl  font-medium text-backround mb-6">
          Trusted by leaders in 50+ industries
        </p>

      
        <div
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-6 bg-muted py-4
          sm:gap-x-8
          lg:gap-x-12
          xl:gap-x-16"
        >
          {logos.map((logo, i) => (
            <div
              key={i}
              className="flex items-center justify-center   "
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                width={120}
                height={40}
                className="object-contain h-8 sm:h-7 lg:h-10 w-auto"
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Trust;