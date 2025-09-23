import { useContext } from "react";
import { IoHeart } from "react-icons/io5";
import { IoMdStar } from "react-icons/io";
import { menuContext } from "../App";
import { useDispatch, useSelector } from "react-redux";
import { setCartItems } from "../slices/cartSlice";

const FavoriteCards = () => {
  const dispatch = useDispatch();
  const reduxCart = useSelector((state) => state.cartInfo.cart);
  const { menu, setMenu } = useContext(menuContext);

  // Collect all favorite items from all cuisines
  const getFavoriteItems = () => {
    const favorites = [];
    const cuisines = [
      "southIndian",
      "northIndian",
      "Italian",
      "Japanese",
      "American",
      "Desserts",
      "iceCream",
    ];

    cuisines.forEach((cuisine) => {
      if (menu[cuisine]) {
        menu[cuisine].forEach((item, index) => {
          if (item.like) {
            favorites.push({
              ...item,
              cuisineType: cuisine,
              itemIndex: index,
            });
          }
        });
      }
    });

    return favorites;
  };

  const favoriteItems = getFavoriteItems();

  // Handle favorite toggle (remove from favorites)
  const handleFav = (cuisineType, itemIndex) => {
    setMenu((prevMenu) => ({
      ...prevMenu,
      [cuisineType]: prevMenu[cuisineType].map((item, index) =>
        index === itemIndex ? { ...item, like: !item.like } : item
      ),
    }));
  };

  // Handle add to cart
  const handleCart = (cuisineType, itemIndex) => {
    setMenu((prevMenu) => ({
      ...prevMenu,
      [cuisineType]: prevMenu[cuisineType].map((item, index) =>
        index === itemIndex ? { ...item, add: false } : item
      ),
    }));
  };

  // Handle cart items dispatch
  const handleCartItems = (item) => {
    if (!reduxCart.some(cartItem => cartItem.dish === item.dish)) {
      dispatch(setCartItems({ ...item, count: 1 }));
    }
  };

  return (
    <section className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="max-w-xl sm:max-w-3xl sm:m-auto md:max-w-5xl md:m-auto">
        <div className="font-primary px-4 py-6">
          <h1 className="font-semibold text-2xl sm:text-3xl md:text-4xl text-center text-orange">
            My Favorites
          </h1>
          <p className="text-center text-gray-600 mt-2">
            Your favorite dishes in one place
          </p>
        </div>
      </div>

      {/* Favorites Grid */}
      {favoriteItems.length === 0 ? (
        <div className="text-center py-16">
          <IoHeart className="text-gray-300 text-6xl mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-600 mb-2">
            No favorites yet
          </h2>
          <p className="text-gray-500">
            Start adding your favorite dishes from the menu!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 justify-items-center lg:mt-7 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xs:gap-5 sm:gap-6 lg:gap-4 xs:mx-5 sm:mx-6 lg:mx-8 font-primary pb-24 md:pb-8">
          {favoriteItems.map((item) => (
            <div
              key={`${item.cuisineType}-${item.itemIndex}`}
              className="hover:scale-[.97] w-56 s:w-64 xs:w-44 sm:w-52 md:w-48 lg:w-64 rounded-md hover:shadow box-border pt-2 px-2 bg-white"
            >
              {/* Image div */}
              <div>
                <div className="relative">
                  <img
                    src={item.image}
                    alt={item.dish}
                    className="rounded-md lg:h-52 w-60 h-40 lg:w-72 object-cover"
                  />
                  <span
                    onClick={() => handleFav(item.cuisineType, item.itemIndex)}
                    className="absolute right-3 top-2 cursor-pointer"
                  >
                    <IoHeart className="text-red-600 text-lg lg:text-xl" />
                  </span>
                </div>
                {/* Price div */}
                <div className="px-1 py-2 box-border">
                  <div className="flex justify-between items-center">
                    <h1 className="text-base lg:text-lg text-[#333333] font-semibold">
                      {item.dish}
                    </h1>
                    <span className="flex items-center text-sm bg-[#267E3E] text-white px-1 rounded-md">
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
                        handleCart(item.cuisineType, item.itemIndex);
                        handleCartItems(item);
                      }}
                    >
                      ADD
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default FavoriteCards;
