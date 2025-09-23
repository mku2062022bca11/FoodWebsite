import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { IoAdd } from "react-icons/io5";
import Navbar from "../components/Navbar";
import Menucards from "../components/Menucards";
import Landingfoot from "../components/Landingfoot";
import AddFoodModal from "../components/AddFoodModal";

const Menu = () => {
  const [searchParams] = useSearchParams();
  const selectedCuisine = searchParams.get('cuisine');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddNewFood = () => {
    console.log("Add New Food button clicked");
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <Navbar />
      <Menucards selectedCuisine={selectedCuisine} />

      {/* Add New Food Button */}
      <div className="flex justify-center py-6 bg-white relative z-20 mb-20 md:mb-0">
        <button
          onClick={handleAddNewFood}
          className="flex items-center gap-2 bg-orange text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors shadow-lg cursor-pointer select-none"
          type="button"
        >
          <IoAdd className="text-xl" />
          Add New Food
        </button>
      </div>

      <Landingfoot />

      {/* Add Food Modal */}
      <AddFoodModal isOpen={isModalOpen} onClose={handleCloseModal} />
    </>
  );
};

export default Menu;
