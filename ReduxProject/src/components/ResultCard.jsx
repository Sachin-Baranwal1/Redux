import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addCollection, addToast } from "../redux/features/collectionSlice";

const ResultCard = ({ item }) => {
  const dispatch = useDispatch()
  const addToCollection = (item)=> {
     dispatch(addCollection(item))   
     dispatch(addToast())
     
  }
  return (
    <div className="h-full w-full relative inset-shadow-teal-600">
       <a target="_blank" href={item.src}>
        {item.type === "Photo" || item.type === "gif" ? (
          <img src={item.src} alt="" className=" h-80 w-100  rounded-2xl" />
        ) : (
          <video
            src={item.src}
             autoPlay muted loop playsInline
            className=" h-80 w-100 rounded-2xl object-cover"
          ></video>
        )}
        </a>
        <div
          className=" flex gap-5 items-center justify-between w-full absolute bottom-0 py-7 px-6 text-white 
          "
        >
          <h1 className="text-xl font-semibold overflow-hidden capitalize">{item.title}</h1>
          <button onClick={()=> {addToCollection(item)}} className="active:scale-95 px-5 h-10 py-2 bg-rose-900 rounded-xl font-medium cursor-pointer">Save</button>
        </div>
    </div>
  );
};

export default ResultCard;
