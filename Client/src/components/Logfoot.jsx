import React from "react";
import { FaFacebookSquare } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { RiInstagramFill } from "react-icons/ri";

const Logfoot = () => {
  return (
    <>
      <footer className="bg-slate-50 md:flex md:items-center md:px-5 md:justify-between font-primary pt-16 xl:pt-8">
        <ul className="hidden md:inline-flex gap-9 items-end text-xs pl-12">
          <li>Explore</li>
          <li>What</li>
          <li>Help & Feedback</li>
          <li>Contact</li>
        </ul>

        <div className="md:pb-3 ">
          <div className="flex justify-center md:justify-end md:pr-4 text-gray-400 gap-2 pt-10">
            <FaFacebookSquare />
            <FaTwitter />
            <RiInstagramFill />
          </div>
          <p className="text-center px-3 mt-2 text-[12px] text-gray-400 font-semibold">
            © 2024 FoodCourt. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
};

export default Logfoot;
