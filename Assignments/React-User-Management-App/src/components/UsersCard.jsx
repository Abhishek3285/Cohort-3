import React from 'react'

const UsersCard = ({ users, setToggle }) => {
  return (
    <div className="flex flex-col gap-2 rounded border border-black p-2">
      <div className="h-50 w-50 rounded-lg ">
        <img
          className="object-cover h-full w-full rounded-lg"
          src={users.image}
          alt=""
        />
      </div>
      <div className="flex flex-col gap-1">
        <h1 className="font-semibold">{users.name}</h1>
        <p className="text-sm ">{users.email}</p>
        <p className="text-sm">{users.contact}</p>
      </div>
      <div className="flex justify-between p-2">
        <button
          onClick={() => setToggle((prev)=> !prev)}
          className="bg-yellow-400 py-2 px-4 text-sm font-semibold rounded  cursor-pointer"
        >
          Update
        </button>
        <button className="bg-red-600 py-2 px-4 text-sm font-semibold rounded  cursor-pointer">
          Delete
        </button>
      </div>
    </div>
  );
};

export default UsersCard