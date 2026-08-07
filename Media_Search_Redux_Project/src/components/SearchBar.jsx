import React from "react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { setQuery } from "../redux/features/searchSlice";


const SearchBar = () => {

    const [text, setText] = useState('')

    const dispatch = useDispatch()

    const handleSubmit = (e) => {
        e.preventDefault();

        dispatch(setQuery(text))

        setText('')
    }

    return (
      <div>
        <form
          onSubmit={(e) => {
            handleSubmit(e);
          }}
          className="flex bg-(--c1) p-5 gap-5"
        >
          <input
            value={text}
            onChange={(e) => {
              setText(e.target.value);
            }}
            className=" w-full p-2 rounded border px-4 py-2 outline-none border-white "
            required
            type="text"
            placeholder="search anything"
          />
          <button className=" active:scale-95 bg-amber-700  px-8 py-3 text-lg rounded cursor-pointer">
            Search
          </button>
        </form>
      </div>
    );
};

export default SearchBar;
