import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  setResults,
  setLoading,
  setError,
} from "../redux/features/searchSlice";
import ResultCard from "./ResultCard";
import { fetchGifs, fetchPhoto, fetchVideos } from "../api/mediaApi";
const ResultGrid = () => {
  const { result, error, loading, query, activeTab } = useSelector(
    (store) => store.search,
  );
  const dispatch = useDispatch();
  useEffect(() =>  {
    if (!query) {
      return;
    }
    const fetchdata = async () => {
      try {
        dispatch(setLoading());
        let data;
        if (activeTab === "Photos") {
          let response = await fetchPhoto(query);
          data = response.results.map((item) => ({
            id: item.id,
            url: item.urls,
            title: item.alt_description,
            type: "Photo",
            thumnail: item.urls.small,
            src: item.urls.full,
          }));
        } else if (activeTab === "Videos") {
          let response = await fetchVideos(query);
          data = response.videos.map((item) => ({
            id: item.id,
            type: "Video",
            title: item.user.name || "No title",
            thumnail: item.image,
            src: item.video_files[0].link,
          }));
        } else if (activeTab === "GIF") {
          let response = await fetchGifs(query);
          data = response.data.map((item) => ({
            id: item.id,
            type: item.type,
            title: item.title || "No title",
            thumnail: item.images.original.url,
            src: item.images.original.url,
          }));
        }
        dispatch(setResults(data));
      } catch (err) {
        dispatch(setError(err.message || "Failed to fetch data"));
      }
    };
    fetchdata();
  },
  [activeTab, query, dispatch],
);

if (error) return <h1>Error.. </h1>;
if (loading) return <h1>Loading.. </h1>;
if (!query || result.length === 0) {
  return (
    <h1 className="text-3xl font-bold text-center mt-10">
    Please enter a search query...
    </h1>
  );}
  return (
    <div className="flex flex-wrap justify-center overflow-auto h-full w-full gap-5 ">
    {
      result.map((item,idx) => {
        return <div key={idx} >
        <ResultCard item={item}/>
        </div>        
      })}
      </div>
    );
  };
  
  export default ResultGrid;
