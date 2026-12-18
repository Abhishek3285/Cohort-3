import React from 'react'

const Navbar = ({ setToggle }) => {
  return (
    <div className="flex rounded justify-between items-center bg-black p-2 h-15 text-white">
      <div className="">
        <img
          className="h-10 rounded-full"
          src="https://static.vecteezy.com/system/resources/previews/046/409/821/non_2x/avatar-profile-icon-in-flat-style-male-user-profile-illustration-on-isolated-background-man-profile-sign-business-concept-vector.jpg"
          alt=""
        />
      </div>
      <div className="flex gap-4 font-semibold">
        <h1>Home</h1>
        <h1>About</h1>
        <h1>Contact</h1>
      </div>
      <button
        onClick={() => setToggle((prev) => !prev)}
        className="bg-blue-600 rounded font-semibold px-4 py-2 cursor-pointer "
      >
        Create User
      </button>
    </div>
  );
};

export default Navbar