import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setActiveTab } from "../redux/features/searchSlice";

const Tabs = () => {
  const arr = ["Photos", "Videos", "GIF"];
  const dispatch = useDispatch();

  const btn_feature =
    " duration-300  hover:bg-teal-600 hover:translate-x-3 text-white font-bold px-5 py-2 rounded uppercase";

  const activeTab = useSelector(state => state.search.activeTab);

  return (
    <div className="flex gap-6 p-6 ">
      {arr.map((value, idx) => (
        <button
          key={idx}
          className={`${
            activeTab === value ? "bg-blue-600" : "bg-orange-500"
          } ${btn_feature}`}
          onClick={() => dispatch(setActiveTab(value))}
        >
          {value}
        </button>
      ))}
    </div>
  );
};

export default Tabs;
