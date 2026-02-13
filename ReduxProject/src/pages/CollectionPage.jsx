import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  removeCollection,
  removeToast,
} from "../redux/features/collectionSlice";

const collectionPage = () => {
  
  const dispatch = useDispatch();
  const collection = useSelector((state) => state.collection.items);

  const removeItem = (item) => {
    dispatch(removeCollection(item.id));
    dispatch(removeToast());
  };
  return (
    <div className="flex gap-5  py-5 justify-center  flex-wrap">
      {collection.map((item) => {
        return (
          <div key={item.id} className="relative text-center px-5  ">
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
            <div className="absolute  top-4 right-10 bg-transparent">
              <button
                onClick={() => removeItem(item)}
                className="bg-transparent  px-3 py-2 rounded active:scale-95 "
              >
                ❌
              </button>
            </div>
            <div className="absolute top-2 px-10">
              <h1 className="font-semibold capitalize text-teal-500 whitespace-pre-wrap">
                {item.title}
              </h1>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default collectionPage;
