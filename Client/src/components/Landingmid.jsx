import React from "react";
import scan from "../assets/scan.png";
import { BiSolidDish } from "react-icons/bi";

const Landingmid = () => {
  return (
    <>
      <section className="hidden md:block mt-16 my-4 font-primary bg-[#161b1f]">
        <div className="flex gap-10 max-w-3xl justify-between items-center lg:max-w-4xl lg:m-auto xl:max-w-6xl xl:m-auto m-auto">
          <div className="leading-8 xl:leading-10 ">
            <h1 className="text-base lg:text-lg inline-flex gap-1 items-center text-orange font-bold">
              <BiSolidDish />
              FoodCourt
            </h1>
            <p className="text-white text-2xl lg:text-3xl xl:text-4xl xl:font-bold lg:font-semibold font-bold">
              Get the FoodCourt App now!
            </p>
            <p className="text-[#808588] xl:mt-2 text-sm xl:text-lg lg:text-base">
              For best offers and discounts curated specially for you.
            </p>
          </div>
          <div className="pt-6">
            <img src={scan} alt="" />
          </div>
        </div>
      </section>
    </>
  );
};

export default Landingmid;
