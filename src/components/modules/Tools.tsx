import Image from "next/image";
import NMContainer from "../shared/MNContainer";

import a from "@/assets/Tools/image 11.png";
import b from "@/assets/Tools/image 12.png";
import c from "@/assets/Tools/image 13.png";
import d from "@/assets/Tools/image 14.png";
import e from "@/assets/Tools/image 15.png";
import f from "@/assets/Tools/image.png";
import g from "@/assets/Tools/image 14.png";
import h from "@/assets/Tools/image 15.png";
import i from "@/assets/Tools/image.png";

const tools = [a, b, c, d, e, f, g, h, i];

const Tools = () => {
  return (
    <div>
      <NMContainer
        title={
          <>
            Our <span className="text-primary">Tools</span>
          </>
        }
        description="Lorem ipsum dolor sit amet, consectetur adipiscing elit..."
      />
<div className="bg-muted py-5">
      {/* Grid */}
      <div className="max-w-4xl mx-auto grid grid-cols-3 gap-6 mt-10 ">
        {tools.map((tool, index) => (
          <div
            key={index}
            className="flex items-center justify-center p-4 rounded-xl border bg-background hover:shadow-md transition"
          >
            <Image
              src={tool}
              alt={`tool-${index}`}
              className="w-24 h-16 object-contain"
            />
          </div>
        ))}
      </div>
</div>

    </div>
  );
};

export default Tools;