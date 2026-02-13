import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setQuery } from "../redux/features/searchSlice";
const SearchBar = () => {
  const [text, setText] = useState("");
  const dispatch = useDispatch();
  function submitHandler(e) {
    e.preventDefault()
     dispatch(setQuery(text))
    setText("")
  }
  return (
    <div>
      <form
        action=""
        className="flex gap-5 bg-teal-800 py-5  px-10 w-full"
        onSubmit={(e) => {
          submitHandler(e)
        }}
      >
        <input
          required
          name="Input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full border-2 px-4 py-2 text-xl rounded border-gray-9000 outline-none"
          type="text"
          placeholder="Search Anything..."
        />
        <button className="active:scale-90 border-2 px-4 py-2 text-xl rounded outline-none cursor-pointer">
          Search
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
