import React, { useState } from "react";
import { Link ,useLocation} from "react-router-dom";
import { BrushCleaning } from "lucide-react";
import { clearCollection } from "../redux/features/collectionSlice";
import { useDispatch } from "react-redux";
const Navbar = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const isCollectionPage = location.pathname === "/collection"
  return (
    <div className="sticky top-0 z-50 p-5 flex  justify-between text-center bg-(--c4) text-xl font-semibold text-(--c6)">
      <h2>Media Search</h2>
      <div className="flex justify-center items-center gap-5">
        {isCollectionPage && (
          <BrushCleaning
            size={35}
            className="active:scale-90 cursor-pointer"
            onClick={() => dispatch(clearCollection())}
          />
        )}
        <Link
          className="px-4 py-1 bg-(--c7) text-(--c1) rounded active:scale-95"
          to="/" 
         
        >
          Search
        </Link>
        <Link
          className="px-4 py-1 bg-red-700 text-(--c7) rounded active:scale-95"
          to="/collection"
          
        >
          Collection
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
