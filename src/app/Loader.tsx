import { Globe } from "lucide-react";

export default function Loader() {
  return (
  <div className="fixed top-0 left-0 w-[100vw] h-[100vh] z-[9999] flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-blue-100 to-yellow-50 animate-fadeIn transition-opacity duration-1000 p-4">
      {/* Logo Animation */}
      <div className="mb-10 animate-pulse ">
        <div className="text-5xl md:text-7xl font-extrabold tracking-wide text-blue-700 w-full  md:flex">
          <div className="w-full text-center">Build</div>
          <div className="w-full text-center text-yellow-500">And</div>
          <div className="w-full text-center">Launch</div>
          <div className="w-full text-center text-blue-900 display-inline">.co</div>
        </div>
      </div>
      {/* Animated Globe Icon */}
      <div className="mb-8 animate-spin-slow">
        <Globe className="h-20 w-20 text-yellow-500 drop-shadow-lg" />
      </div>
      {/* Motto & Tagline Animation */}
      <div className="text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-blue-900 mb-4 animate-fadeInUp">Build. Launch. Scale. <span className="text-yellow-500">Fast.</span></h2>
        <p className="text-lg md:text-2xl text-blue-700 font-light animate-fadeInUp delay-500">
          Transforming your ideas into live products in days, not months.<br />
          <span className="text-blue-900 font-semibold">Web Apps, Websites & More—Ready to Launch.</span>
        </p>
      </div>
      {/* Loading Bar Animation */}
      <div className="mt-12 w-64 h-2 bg-blue-200 rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-yellow-400 via-blue-700 to-blue-900 animate-loaderBar"></div>
      </div>
    </div>
  );
}
