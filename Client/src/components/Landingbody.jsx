import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import briyani from "../assets/Biryani.png";
import burger from "../assets/Burger.avif";
import cake from "../assets/Cake.avif";
import chinese from "../assets/Chinese.png";
import icecream from "../assets/ice Cream.png";
import kebab from "../assets/Kebab.png";
import noodles from "../assets/Noodles.png";
import northindian from "../assets/North Indian.png";
import pastry from "../assets/Pastry.png";
import pizza from "../assets/Pizza.png";
import rolls from "../assets/Rolls.png";
import salad from "../assets/Salad.png";
import shake from "../assets/Shake.png";
import shawarma from "../assets/Shawarma.avif";
import southindian from "../assets/South Indian.png";
import { IoChevronBackCircleOutline } from "react-icons/io5";
import { IoChevronForwardCircleOutline } from "react-icons/io5";
import grocery from "../assets/grocery.png"
import fooddelivery from "../assets/fooddelivery.png"
import { FaCircleArrowRight } from "react-icons/fa6";
import { FaArrowRightLong } from "react-icons/fa6";

const Landingbody = () => {
  const navigate = useNavigate();

  // Mapping of food images to cuisine categories
  const cuisineMapping = {
    [briyani]: "northIndian",
    [burger]: "American",
    [cake]: "Desserts",
    [chinese]: "northIndian",
    [icecream]: "iceCream",
    [kebab]: "northIndian",
    [noodles]: "Japanese",
    [northindian]: "northIndian",
    [pastry]: "Desserts",
    [pizza]: "Italian",
    [rolls]: "American",
    [salad]: "American",
    [shake]: "Desserts",
    [shawarma]: "northIndian",
    [southindian]: "southIndian",
  };

  const lists = [
    { id: 1, name: briyani, cuisine: cuisineMapping[briyani] },
    { id: 2, name: burger, cuisine: cuisineMapping[burger] },
    { id: 3, name: cake, cuisine: cuisineMapping[cake] },
    { id: 4, name: chinese, cuisine: cuisineMapping[chinese] },
    { id: 5, name: icecream, cuisine: cuisineMapping[icecream] },
    { id: 6, name: kebab, cuisine: cuisineMapping[kebab] },
    { id: 7, name: noodles, cuisine: cuisineMapping[noodles] },
    { id: 8, name: northindian, cuisine: cuisineMapping[northindian] },
    { id: 9, name: pastry, cuisine: cuisineMapping[pastry] },
    { id: 10, name: pizza, cuisine: cuisineMapping[pizza] },
    { id: 11, name: rolls, cuisine: cuisineMapping[rolls] },
    { id: 12, name: salad, cuisine: cuisineMapping[salad] },
    { id: 13, name: shake, cuisine: cuisineMapping[shake] },
    { id: 14, name: shawarma, cuisine: cuisineMapping[shawarma] },
    { id: 15, name: southindian, cuisine: cuisineMapping[southindian] },
  ];

  const handleFoodClick = (cuisine) => {
    navigate(`/menu?cuisine=${cuisine}`);
  };

  const scrollCard = useRef(null)

  const scrollLeft = () => {
    scrollCard.current.scrollLeft -= 200
  }

  const scrollRight = () => {
    scrollCard.current.scrollLeft += 200
  }

  return (
    <>
      <body className="px-2 font-primary">
          <h1 className="flex items-center md:gap-5 gap-2 text-lg px-4 md:pt-8 md:px-8 md:py-2 md:text-2xl text-gray-900 font-semibold">Order our best food options <FaArrowRightLong /></h1>
        <div ref={scrollCard} className="md:grid grid-cols-5 justify-items-center py-2 flex overflow-x-scroll scroll whitespace-nowrap scroll-smooth scrollbar-hide">
          {lists.map((list) => (
            <img
              key={list.id}
              src={list.name}
              alt=""
              className="w-32 hover:scale-110 ease-in-out duration-300 cursor-pointer"
              onClick={() => handleFoodClick(list.cuisine)}
            />
          ))}
        </div>
        <div className="flex justify-center gap-3">
        <IoChevronBackCircleOutline onClick={scrollLeft} className="md:hidden text-gray-900 hover:text-gray-600" size={20}/>
        <IoChevronForwardCircleOutline onClick={scrollRight} className="md:hidden text-gray-900 hover:text-gray-600" size={20}/>
        </div>
        <div className="md:hidden justify-items-center mt-6 font-primary mr-2 ml-2 max-w-md sm:max-w-xl sm:m-auto xs:m-auto xs:mt-5">
            <div className="w-full h-64 bg-gray-100 rounded-3xl shadow-lg px-3 py-6 sm:mt-4">
              <h1 className="uppercase text-2xl font-bold text-gray-700">Food delivery</h1>
              <h1 className="uppercase text-lg font-semibold text-gray-500">From Restaurants</h1>
              <p className="mt-2 uppercase text-orange font-semibold">upto 60% off</p>
              <div className="flex items-center justify-around">
              <FaCircleArrowRight size={38}  className="text-orange mt-5"/>
              <img src={fooddelivery} alt="" className="w-44 relative left-14 sm:left-24 top-2" />
              </div>
            </div>
            <div className="w-full h-64 bg-gray-100 rounded-3xl mt-5 shadow-lg px-3 py-6">
              <h1 className="uppercase text-2xl font-bold text-gray-700">Instamart</h1>
              <h1 className="uppercase text-lg font-semibold text-gray-500">Instant Grocery</h1>
              <p className="mt-2 uppercase text-orange font-semibold">upto 60% off</p>
              <div className="flex items-center justify-around">
              <FaCircleArrowRight size={38}  className="text-orange mt-5"/>
              <img src={grocery} alt="" className="w-44 relative left-14 sm:left-24 top-2" />
              </div>
            </div>
          </div>
      </body>
    </>
  );
};

export default Landingbody;
