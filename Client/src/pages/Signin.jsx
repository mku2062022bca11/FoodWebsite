import Signinhead from "../components/Signinhead";
import Signcard from "../components/Signcard";
import Signfoot from "../components/Signfoot";

const Signin = () => {
  return (
    <>
      <div className="flex flex-col md:flex-row min-h-screen bg-slate-50">
        {/* Left side - Signinhead */}
        <div className="w-full md:w-1/2 flex items-center justify-center p-5">
          <Signinhead />
        </div>

        {/* Right side - Signcard */}
        <div className="w-full md:w-1/2 flex items-center justify-center p-5">
          <Signcard />
        </div>
      </div>

      {/* Bottom - Signfoot */}
      <Signfoot />
    </>
  );
};

export default Signin;
