import React from "react";

const Footer = () => {
  return (
    <div className="bg-slate-800  text-white flex flex-col justify-center items-center w-full mt-auto">
      <div className="logo font-bold text-white text-2xl">
        <span className="text-green-500">&lt;</span>
        <span>Pass</span>
        <span className="text-green-500">OP/</span>
        <span className="text-green-500">&gt;</span>
      </div>

      <div className="flex justify-center items-center">
        Created with <img className="invert w-10 p-2" src="react.svg" alt="" />
        by markiv
      </div>
    </div>
  );
};

export default Footer;
