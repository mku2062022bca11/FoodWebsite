import { useState, useContext } from "react";
import { IoClose } from "react-icons/io5";
import { menuContext } from "../App";
import { cuisines } from "../assets/Data";

const AddFoodModal = ({ isOpen, onClose }) => {
  const { menu, setMenu } = useContext(menuContext);
  const [formData, setFormData] = useState({
    cuisine: "southIndian",
    dish: "",
    description: "",
    price: "",
    rating: "4.3",
    image: ""
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate required fields
    if (!formData.dish || !formData.description || !formData.price) {
      alert("Please fill in all required fields");
      return;
    }

    // Create new food item
    const newFoodItem = {
      image: formData.image || "https://via.placeholder.com/300x200?text=New+Food", // Default placeholder image
      dish: formData.dish,
      rating: formData.rating,
      description: formData.description,
      price: formData.price,
      like: false,
      add: false, // Set to false to identify as custom item for persistence
      isCustom: true // Additional flag to identify custom items
    };

    // Add to selected cuisine
    setMenu(prevMenu => {
      const currentCuisineItems = prevMenu[formData.cuisine] || [];
      return {
        ...prevMenu,
        [formData.cuisine]: [...currentCuisineItems, newFoodItem]
      };
    });

    // Reset form and close modal
    setFormData({
      cuisine: "southIndian",
      dish: "",
      description: "",
      price: "",
      rating: "4.3",
      image: ""
    });

    onClose();
    alert(`New food item "${formData.dish}" added to ${formData.cuisine} menu successfully!`);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-800">Add New Food Item</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            <IoClose />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Cuisine Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Cuisine Category *
            </label>
            <select
              name="cuisine"
              value={formData.cuisine}
              onChange={handleInputChange}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange focus:border-transparent"
              required
            >
              {cuisines.map((cuisine) => {
                // Map display names to actual menu object keys
                const getMenuKey = (name) => {
                  const keyMap = {
                    "South Indian": "southIndian",
                    "North Indian": "northIndian",
                    "Italian": "Italian",
                    "Japanese": "Japanese",
                    "American": "American",
                    "Desserts": "Desserts",
                    "Ice Cream": "iceCream"
                  };
                  return keyMap[name] || name.toLowerCase().replace(/\s+/g, '');
                };

                return (
                  <option key={cuisine.key} value={getMenuKey(cuisine.name)}>
                    {cuisine.name}
                  </option>
                );
              })}
            </select>
          </div>

          {/* Dish Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Dish Name *
            </label>
            <input
              type="text"
              name="dish"
              value={formData.dish}
              onChange={handleInputChange}
              placeholder="Enter dish name"
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange focus:border-transparent"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Enter dish description"
              rows="3"
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange focus:border-transparent"
              required
            />
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Price (₹) *
            </label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleInputChange}
              placeholder="Enter price"
              min="1"
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange focus:border-transparent"
              required
            />
          </div>

          {/* Rating */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Rating
            </label>
            <select
              name="rating"
              value={formData.rating}
              onChange={handleInputChange}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange focus:border-transparent"
            >
              <option value="5.0">5.0 ⭐</option>
              <option value="4.9">4.9 ⭐</option>
              <option value="4.8">4.8 ⭐</option>
              <option value="4.7">4.7 ⭐</option>
              <option value="4.6">4.6 ⭐</option>
              <option value="4.5">4.5 ⭐</option>
              <option value="4.4">4.4 ⭐</option>
              <option value="4.3">4.3 ⭐</option>
              <option value="4.2">4.2 ⭐</option>
              <option value="4.1">4.1 ⭐</option>
              <option value="4.0">4.0 ⭐</option>
            </select>
          </div>

          {/* Image URL (Optional) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Image URL (Optional)
            </label>
            <input
              type="url"
              name="image"
              value={formData.image}
              onChange={handleInputChange}
              placeholder="https://example.com/image.jpg"
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange focus:border-transparent"
            />
            <p className="text-xs text-gray-500 mt-1">
              Leave empty to use default placeholder image
            </p>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-400 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-orange text-white py-2 px-4 rounded-md hover:bg-orange-600 transition-colors"
            >
              Add Food Item
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddFoodModal;
