import React from 'react'

const Footer = () => {
  return (
    <div className=" border-t-2 border-white h-25 w-full mx-auto flex flex-col gap-1 justify-center items-center">
      <h1 className="text-center">
        <span className=" text-xl font-semibold text-red-500 "> CostaMart</span>
      </h1>
      <p className="text-xs text-gray-500">
        © 2026 CostaMart • Built with React
      </p>
      <p className="text-xs text-gray-500">
        React Router, Dynamic Routing, Context API and Tailwind CSS.
      </p>
    </div>
  );
}

export default Footer