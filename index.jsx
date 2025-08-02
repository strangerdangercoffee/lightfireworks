import React from "react";
import arrow1 from "./arrow-1.svg";
import img from "./img.png";

export const Hero = () => {
  return (
    <div className="relative w-[1280px] h-[720px] bg-colorwhite rounded-[10px] overflow-hidden">
      <img
        className="absolute w-[1216px] h-[234px] top-[472px] left-8"
        alt="Img"
        src={img}
      />

      <div className="inline-flex items-center gap-5 absolute top-[385px] left-[1065px]">
        <img
          className="relative w-[16.71px] h-[16.71px] ml-[-0.71px]"
          alt="Arrow"
          src={arrow1}
        />

        <div className="relative w-fit mt-[-1.00px] [font-family:'Poppins-Medium',Helvetica] font-medium text-colorblack text-[28px] tracking-[-0.84px] leading-7 whitespace-nowrap">
          Learn More
        </div>
      </div>

      <header className="inline-flex flex-col items-start gap-8 absolute top-[135px] left-[23px] bg-transparent">
        <div className="relative w-fit mt-[-1.00px] [font-family:'Poppins-Medium',Helvetica] font-medium text-colorblack text-9xl tracking-[-7.68px] leading-[108.8px]">
          Light Fireworks <br />
          Communications
        </div>

        <div className="relative w-fit [font-family:'Poppins-Medium',Helvetica] font-medium text-colorblack text-[28px] tracking-[-0.84px] leading-7 whitespace-nowrap">
          (Hero Section)
        </div>
      </header>

      <div className="absolute w-[1223px] h-[18px] top-[19px] left-8">
        <div className="absolute top-0 left-0 [font-family:'Poppins-SemiBold',Helvetica] font-semibold text-colorblack text-xs tracking-[-0.60px] leading-[normal]">
          hero—kit
        </div>

        <div className="absolute top-0 left-[827px] [font-family:'Poppins-SemiBold',Helvetica] font-semibold text-colorblack text-xs tracking-[-0.60px] leading-[normal]">
          about, services, work, contact
        </div>

        <div className="absolute top-0 left-[1156px] [font-family:'Poppins-SemiBold',Helvetica] font-semibold text-colorblack text-xs tracking-[-0.60px] leading-[normal]">
          ig, tw, fb, yt
        </div>
      </div>
    </div>
  );
};
