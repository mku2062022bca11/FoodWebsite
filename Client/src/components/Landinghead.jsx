import React, { useContext } from "react";
import dish from "../assets/Dish-removebg.png";
import veg from "../assets/veg.png";
import { IoSearch } from "react-icons/io5";
import fooddelivery from "../assets/fooddelivery.png";
import { FaCircleArrowRight } from "react-icons/fa6";
import grocery from "../assets/grocery.png";
import { alertContext, formContext } from "../App";


const Landinghead = () => {
  const { form } = useContext(formContext) 
  const { alert } = useContext(alertContext)

  return (
    <>
      <main className="relative md:bg-orange md:h-fit pb-5 px-4 overflow-hidden">
        <div class={`${alert? "" : "md:hidden"} hidden font-primary fixed md:flex flex-col items-center w-full max-w-xs p-4 space-x-4 bg-gray-100 rounded-lg shadow top-4 xl:right-5 md:right-2 md:z-10`}>
          <div className="absolute loading top-0 left-0 h-1 rounded-t-lg w-full bg-blue-500"></div>
          <div class="text-base font-normal">
            Hey, <span className="font-semibold">{form.username}</span>! You’re now logged in.
          </div>
        </div>
        <div className="max-w-2xl m-auto relative">
          <div className="md:translateLeft hidden md:block absolute md:-right-[190px] md:top-24 md:w-80 lg:w-full lg:-right-[600px] xl:-right-[650px] lg:top-20">
            <img src={dish} alt="" />
          </div>
          <div className="md:translateRight hidden md:block absolute md:-left-[200px] md:top-10 md:w-80 lg:w-full lg:-left-[450px] xl:-left-[520px] lg:top-3">
            <img src={veg} alt="" />
          </div>
          <div className="hidden md:block text-center pt-12 font-primary">
            <h1 className="md:scale-2 text-4xl lg:text-[2.70rem] lg:leading-[50px] font-bold md:text-white">
              Order Food & Groceries. Taste the Difference. FoodCourt!
            </h1>
          </div>
          <div className="flex font-primary items-center justify-between px-2 py-2">
            <h1 className="font-semibold text-lg sm:text-xl md:hidden">
              Welcome <span>{form.username}!</span>
            </h1>
          </div>
          <div className="md:scale-2 flex md:w-2/4 md:mt-3 m-auto items-center gap-3 bg-gray-100 px-2 md:px-3 lg:px-4 py-2 md:py-2 lg:py-3 my-1 rounded-full md:rounded-xl">
            <span className="text-lg md:text-xl text-gray-700 bg-gray-100">
              <IoSearch />
            </span>
            <input
              type="text"
              placeholder="Search food"
              className="bg-gray-100 text-gray-600 md:text-lg md:font-semibold outline-none"
            />
          </div>
          <div className="hidden md:flex justify-evenly mt-8 font-primary">
            <div className="md:scale-2 w-56 h-64 bg-white rounded-3xl shadow-xl px-3 py-6">
              <h1 className="uppercase text-2xl font-bold text-gray-700">
                Food delivery
              </h1>
              <h1 className="uppercase text-lg font-semibold text-gray-500">
                From Restaurants
              </h1>
              <p className="mt-2 uppercase text-orange font-semibold">
                upto 60% off
              </p>
              <div className="flex items-center justify-around">
                <FaCircleArrowRight size={38} className="text-orange mt-14" />
                <img
                  src={fooddelivery}
                  alt=""
                  className="w-36 relative left-10 top-8"
                />
              </div>
            </div>
            <div className="md:scale-2 w-56 h-64 bg-white rounded-3xl shadow-xl px-3 py-6">
              <h1 className="uppercase text-2xl font-bold text-gray-700">
                Instamart
              </h1>
              <h1 className="uppercase text-lg font-semibold text-gray-500">
                Instant Grocery
              </h1>
              <p className="mt-2 uppercase text-orange font-semibold">
                upto 60% off
              </p>
              <div className="flex items-center justify-around">
                <FaCircleArrowRight size={38} className="text-orange mt-14" />
                <img
                  src={grocery}
                  alt=""
                  className="w-36 relative left-10 top-8"
                />
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default Landinghead;

{
}
