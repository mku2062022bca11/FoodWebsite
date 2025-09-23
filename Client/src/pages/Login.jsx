import React from "react";
import Loginhead from "../components/Loginhead";
import Logcard from "../components/Logcard";
import Logfoot from "../components/Logfoot";

const Login = () => {
  return (
    <>
      <div className="flex flex-col md:flex-row min-h-screen bg-slate-50">
        {/* Left side - Loginhead */}
        <div className="w-full md:w-1/2 flex items-center justify-center p-5">
          <Loginhead />
        </div>

        {/* Right side - Logcard */}
        <div className="w-full md:w-1/2 flex items-center justify-center p-5">
          <Logcard />
        </div>
      </div>

      {/* Bottom - Logfoot */}
      <Logfoot />
    </>
  );
};

export default Login;
