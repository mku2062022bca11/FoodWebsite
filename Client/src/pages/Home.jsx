import React from "react";
import Navbar from "../components/Navbar";
import Landinghead from "../components/Landinghead";
import Landingbody from "../components/Landingbody";
import Landingmid from "../components/Landingmid";
import Landingfoot from "../components/Landingfoot"

const Home = () => {
  return (
    <>
      <Navbar />
      <Landinghead />
      <Landingbody />
      <Landingmid />
      <Landingfoot />
    </>
  );
};

export default Home;
