import React from "react";

const Loginhead = () => {
  return (
    <section className="font-primary bg-slate-50">
      <div className="max-w-xl m-auto text-center py-7 px-2">
        <h1 className="font-tittle text-3xl md:text-4xl">FoodCourt</h1>
        <p className="text-gray-400 mt-1 md:mt-3 font-semibold text-xs md:text-sm">
          More than
          <span className="text-orange font-semibold px-1 text-xs md:text-sm">
            10,000 recipes
          </span>
          from around the world!
        </p>
        <img
          src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
          alt="Delicious food"
          className="mt-5 rounded-xl shadow-lg w-full h-auto object-cover"
        />
      </div>
    </section>
  );
};

export default Loginhead;
