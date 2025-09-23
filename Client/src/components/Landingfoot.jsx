import { Link } from "react-router-dom";
import { IoHomeSharp } from "react-icons/io5";
import { MdMenuBook } from "react-icons/md";
import { BsPersonFill } from "react-icons/bs";
import { MdFastfood } from "react-icons/md";
import { IoHeartOutline } from "react-icons/io5";
import { BiSolidDish } from "react-icons/bi";
import { FaFacebookSquare } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { RiInstagramFill } from "react-icons/ri";
import { FaLinkedin } from "react-icons/fa";

const Landingfoot = () => {
  const company = [
    { name: "About Us" },
    { name: "CraveCart Corporate" },
    { name: "Careers" },
    { name: "Team" },
    { name: "CraveCart One" },
    { name: "CraveCart Instamart" },
    { name: "CraveCart Dineout" },
    { name: "CraveCart Genie" },
    { name: "CraveCart Minis" },
  ];

  const contact = [
    { name: "Help & Support" },
    { name: "Partner With Us" },
    { name: "Ride With Us" },
  ];

  const legal = [
    { name: "Terms & Conditions" },
    { name: "Cookie Policy" },
    { name: "Privacy Policy" },
  ];

  const available = [
    { name: "Bangalore" },
    { name: "Gurgaon" },
    { name: "hyderabad" },
    { name: "Delhi" },
    { name: "Mumbai" },
    { name: "Pune" },
  ];

  const life = [
    { name: "Explore With CraveCart" },
    { name: "CraveCart News" },
    { name: "Snackables" },
  ];

  return (
    <>
      <footer className="font-primary">
        <ul className="fixed inset-0 top-[570px] md:hidden text-xl flex justify-evenly mt-12 h-16 items-end bg-gray-100 rounded-t-3xl py-3">
          <Link to="/menu">
            <div className="flex flex-col items-center hover:-translate-y-2 duration-500 ease-in-out hover:cursor-pointer">
              <MdMenuBook className="text-gray-900" />
              <li className="text-sm">Menu</li>
            </div>
          </Link>
          <Link to="/favorites">
            <div className="flex flex-col items-center hover:-translate-y-2 duration-500 ease-in-out hover:cursor-pointer">
              <IoHeartOutline className="text-gray-900" />
              <li className="text-sm">Favorites</li>
            </div>
          </Link>
          <Link to="/home">
            <div className="flex flex-col items-center relative bg-orange px-3 py-3 rounded-full hover:-translate-y-2 duration-500 ease-in-out hover:cursor-pointer">
              <IoHomeSharp className="text-white" />
              <li className="text-sm text-white font-semibold">Home</li>
            </div>
          </Link>
          <Link to="/orders">
            <div className="flex flex-col items-center hover:-translate-y-2 duration-500 ease-in-out hover:cursor-pointer">
              <MdFastfood className="text-gray-900" />
              <li className="text-sm">Orders</li>
            </div>
          </Link>
          <Link to="/account">
            <div className="flex flex-col items-center hover:-translate-y-2 duration-500 ease-in-out hover:cursor-pointer">
              <BsPersonFill className="text-gray-900" />
              <li className="text-sm">Account</li>
            </div>
          </Link>
        </ul>
        <div className="hidden md:block bg-[#f0f0f5] mt-24">
          <div className="grid max-w-4xl xl:max-w-6xl m-auto md:grid-cols-4 xl:grid-cols-5 justify-items-start gap-3 py-5 px-4">
            <div>
              <h1 className="inline-flex text-3xl font-semibold items-center text-orange gap-1">
                <BiSolidDish />
                FoodCourt
              </h1>
              <p className="text-sm text-[#6e7176]">© 2024 FoodCourt Limited</p>
            </div>
            <div className="px-4 xl:row-span-2">
              <h1 className="font-semibold mb-2">Company</h1>
              {company.map((item, index) => (
                <li key={index} className="text-[#6e7176] list-none text-sm leading-8 xl:leading-9">
                  {item.name}
                </li>
              ))}
            </div>
            <div className="">
              <h1 className="font-semibold mb-2">Conatct us</h1>
              {contact.map((item, index) => (
                <li key={index} className="text-[#6e7176] list-none text-sm leading-8 xl:leading-9">
                  {item.name}
                </li>
              ))}
            </div>
            <div className="col-start-2 xl:row-start-1 xl:col-start-5 px-4">
              <h1 className="font-semibold mb-2">Legal</h1>
              {legal.map((item, index) => (
                <li key={index} className="text-[#6e7176] list-none text-sm leading-8 xl:leading-9">
                  {item.name}
                </li>
              ))}
            </div>
            <div className="row-start-1 col-start-4 xl:row-span-2 xl:row-start-1 xl:col-start-4">
              <h1 className="font-semibold mb-2">Available in:</h1>
              {available.map((item, index) => (
                <li key={index} className="text-[#6e7176] list-none text-sm leading-8 xl:leading-9">
                  {item.name}
                </li>
              ))}
            </div>
            <div className="xl:col-start-3">
              <h1 className="font-semibold mb-2">Life at FoodCourt</h1>
              {life.map((item, index) => (
                <li key={index} className="text-[#6e7176] list-none text-sm leading-8 xl:leading-9">
                  {item.name}
                </li>
              ))}
            </div>
            <div>
              <h1 className="font-semibold mb-2">Social Links</h1>
              <ul className="flex gap-3 mt-4 text-lg text-[#6e7176]">
                <FaLinkedin />
                <RiInstagramFill />
                <FaFacebookSquare />
                <FaTwitter />
              </ul>
            </div>
          </div>
          <div className="flex max-w-2xl pb-6 lg:max-w-3xl xl:max-w-5xl xl:m-auto lg:m-auto xl:gap-20 lg:gap-3 m-auto items-center border-t border-gray-500">
            <h1 className="mt-8 text-lg lg:text-xl xl:text-2xl text-[#3d4047] font-semibold">
              For better experience, download the FoodCourt app now
            </h1>
            <div className="flex gap-3 mt-6">
              <img
                className="w-32 xl:w-44 h-12 xl:h-14"
                src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_200,h_65/icon-AppStore_lg30tv"
                alt=""
              />
              <img
                className="w-32 xl:w-44 h-12 xl:h-14"
                src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_200,h_65/icon-GooglePlay_1_zixjxl"
                alt=""
              />
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Landingfoot;
