import { useContext, useState, useEffect } from "react";
import { IoSearch } from "react-icons/io5";
import { IoHeart } from "react-icons/io5";
  import { IoMdStar } from "react-icons/io";
import { cuisines } from "../assets/Data";
import { menuContext } from "../App";
import { useDispatch } from "react-redux";
import { setCartItems } from "../slices/cartSlice";

const Menucards = ({ selectedCuisine }) => {
  const dispatch = useDispatch();
  const { menu, setMenu } = useContext(menuContext);
  const [cuisineState, setCuisineState] = useState(cuisines);
  const [searchTerm, setSearchTerm] = useState("");

  // Set initial cuisine based on URL parameter or default to southIndian
  const [updatedCuisine, setUpdatedCuisine] = useState(
    selectedCuisine && menu[selectedCuisine] ? selectedCuisine : "southIndian"
  );

  // Update active cuisine when selectedCuisine prop changes
  useEffect(() => {
    if (selectedCuisine && menu[selectedCuisine]) {
      setUpdatedCuisine(selectedCuisine);
      // Update cuisine state to show selected cuisine as active
      setCuisineState((prevCuisines) =>
        prevCuisines.map((item) => ({
          ...item,
          isActive: item.name.toLowerCase().replace(/\s+/g, '') ===
                   selectedCuisine.toLowerCase().replace(/\s+/g, '')
        }))
      );
    }
  }, [selectedCuisine, menu]);

  const handleToggle = (index) => {
    setCuisineState((prevCuisines) =>
      prevCuisines.map(
        (item, i) =>
          i === index
            ? { ...item, isActive: true }
            : { ...item, isActive: false } //! li tag index and object index both are same, that time the clicked item is true, other items will be false , again click a another li tag , the component will reRender , the clicked li tag will be true , other li tag isActive will false
      )
    );
  };

  const handleFav = (updatedCuisine, itemIndex) => {
    setMenu((prevMenu) => ({
      ...prevMenu,
      [updatedCuisine]: prevMenu[updatedCuisine].map((item, index) =>
        index === itemIndex ? { ...item, like: !item.like } : item
      ),
    }));
  };

  const handleCuisine = (index) => {
    const cuisines = [
      "southIndian",
      "northIndian",
      "Italian",
      "Japanese",
      "American",
      "Desserts",
      "iceCream",
    ];

    setUpdatedCuisine(cuisines[index]);
  };

  const handleCart = (updatedCuisine, itemIndex) => {
    setMenu((prevMenu) => ({
      ...prevMenu,
      [updatedCuisine]: prevMenu[updatedCuisine].map((item, index) =>
        index === itemIndex ? { ...item, add: false } : item
      ),
    }));
  };



  const handleCartItems = (item) => {
    console.log("handlecartItems is clicked")
    dispatch(setCartItems({ ...item, count: 1 }));
  };

  // Filter menu items based on search term
  const filteredMenuItems = searchTerm
    ? menu[updatedCuisine].filter(item =>
        item.dish.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : menu[updatedCuisine];

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <>
      <section>
        {/* Headings */}
        <div className="z-10 max-w-xl sm:max-w-3xl sm:m-auto md:max-w-5xl md:m-auto">
          <div className="font-primary px-4 py-2">
            <h1 className="font-semibold text-lg sm:text-xl md:hidden">Menu</h1>
          </div>
          <div className=" mx-3 sm:mx-4">
            <div className="flex md:w-2/4 md:mt-3 m-auto items-center gap-3 bg-gray-100 px-2 md:px-3 lg:px-4 py-2 md:py-2 lg:py-3 my-1 rounded-full md:rounded-xl">
              <span className="text-lg md:text-xl text-gray-700 bg-gray-100">
                <IoSearch />
              </span>
              <input
                type="text"
                placeholder="Search food"
                value={searchTerm}
                onChange={handleSearchChange}
                className="bg-gray-100 text-gray-600 md:text-lg md:font-semibold outline-none"
              />
            </div>
          </div>
          <div className="font-primary">
            <ul className="flex flex-wrap lg:gap-8 justify-center sm:mt-5 lg:mt-6 gap-3 my-4 mx-3">
              {cuisineState.map((item, index) => (
                <li
                  key={item.key}
                  className={`${
                    item.isActive
                      ? "bg-[#161b1f] text-white"
                      : "ring-1 ring-[#e6e6e6]"
                  } rounded-full text-sm md:text-base px-2 md:px-3 py-1 hover:cursor-pointer`}
                  onClick={() => {
                    handleToggle(index);
                    handleCuisine(index);
                  }}
                >
                  {item.name}
                </li>
              ))}
            </ul>
          </div>
        </div>
        {/* Card, design */}
        <div className="grid grid-col justify-items-center lg:mt-7 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xs:gap-5 sm:gap-6 lg:gap-4 xs:mx-5 sm:mx-6 lg:mx-8 font-primary">
          {filteredMenuItems.length > 0 ? (
            filteredMenuItems.map((item, itemIndex) => (
            <div
              key={itemIndex}
              className="hover:scale-[.97] w-56 s:w-64 xs:w-44 sm:w-52 md:w-48 lg:w-64 rounded-md hover:shadow box-border pt-2 px-2"
            >
              {/* image div */}
              <div>
                <div className="relative ">
                  <img
                    src={item.image}
                    alt={item.dish}
                    className="rounded-md lg:h-52 w-60 h-40 lg:w-72"
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/300x200?text=Image+Not+Available";
                    }}
                    loading="lazy"
                  />
                  <span
                    onClick={() => handleFav(updatedCuisine, itemIndex)}
                    className="absolute right-3 top-2"
                  >
                    {item.like ? (
                      <IoHeart className="text-red-600 text-lg lg:text-xl" />
                    ) : (
                      <IoHeart className="text-white text-lg lg:text-xl" />
                    )}
                  </span>
                </div>
                {/* price div */}
                <div className="px-1 py-2 box-border">
                  <div className="flex justify-between items-center">
                    <h1 className="text-base lg:text-lg text-[#333333] font-semibold">
                      {item.dish}
                    </h1>
                    <span className=" flex items-center text-sm bg-[#267E3E] text-white px-1 rounded-md">
                      {item.rating}
                      <IoMdStar />
                    </span>
                  </div>
                  <div>
                    <p className="text-xs text-justify my-1 text-[#414449]">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <span className="font-roboto font-semibold text-[#333333]">
                      &#8377;{item.price}
                    </span>
                    <button
                      className="bg-orange px-3 py-1 text-sm rounded-lg font-semibold text-white hover:bg-orange-600 transition-colors"
                      onClick={() => {
                        handleCart(updatedCuisine, itemIndex);
                        handleCartItems(item);
                      }}
                    >
                      ADD
                    </button>
                  </div>
                </div>
              </div>
            </div>
            ))
          ) : (
            <div className="col-span-full text-center py-8">
              <p className="text-gray-500 text-lg">No food items found matching your search.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Menucards;
