import { BiSolidDish } from "react-icons/bi";
import { Link } from "react-router-dom";
import { IoCartSharp } from "react-icons/io5";
import { IoPersonCircleSharp } from "react-icons/io5";
import { useSelector } from "react-redux";

const Navbar = () => {
  const cart = useSelector((state) => state.cartInfo.cart);
  const cartCount = cart.reduce((total, item) => total + item.count, 0);

  const links = [
    { name: "/home" },
    { name: "/favorites" },
    { name: "/menu" },
    { name: "/orders" },
  ];

  return (
    <>
      <nav className="md:bg-orange font-primary">
        <div className="md:grid md:grid-cols-4 lg:grid-cols-3 items-center relative sm:max-w-3xl sm:m-auto md:max-w-4xl md:m-auto lg:max-w-6xl lg:m-auto xl:max-w-full xl:m-auto px-4 xl:mx-3 py-2 text-white">
          <div className="flex items-center justify-between md:col-span-2 lg:col-span-1">
            <h1 className="font-tittle text-orange md:text-white inline-flex gap-2 items-center text-2xl xs:text-3xl md:text-4xl font-bold">
              <BiSolidDish />
             <a href="/home">FoodCourt</a>
            </h1>
            <Link to="/cart">
              <span className="text-gray-700 text-2xl sm:text-3xl md:hidden relative">
                <IoCartSharp />
                {cartCount > 0 && <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1">{cartCount}</span>}
              </span>
            </Link>
          </div>
          <ul className="md:justify-end hidden md:inline-flex xl:gap-6 lg:font-normal">
            {links.map((link, index) => (
              <Link to={link.name} key={index}>
                <li className="uppercase hover:bg-white hover:text-orange duration-300 rounded-full py-1 px-2 font-semibold md:text-sm lg:text-base lg:font-medium hover:cursor-pointer">
                  {link.name.substring(1)}
                </li>
              </Link>
            ))}
          </ul>
          <ul className="hidden md:flex justify-end cursor-pointer gap-5 items-center md:text-xl xl:text-2xl">
            <Link to="/cart">
              <li className="relative">
                <IoCartSharp />
                {cartCount > 0 && <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1">{cartCount}</span>}
              </li>
            </Link>
            <Link to="/account">
              <li>
                <IoPersonCircleSharp />
              </li>
            </Link>
          </ul>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
