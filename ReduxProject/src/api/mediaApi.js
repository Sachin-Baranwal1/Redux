 import axios from "axios";

 const Unsplash_Key = import.meta.env.VITE_UNSPLASH_KEY;
 const Pexels_Key = import.meta.env.VITE_PEXELS_KEY;
 const Giphy_Key = import.meta.env.VITE_GIPHY_KEY;

 export async function fetchPhoto(query,page=1,per_page=20){
    const res = await axios.get('https://api.unsplash.com/search/photos',{
        params:{query,page,per_page},
        headers:{Authorization: `Client-ID ${Unsplash_Key}`}
    })
     return res.data;
 }
export async function fetchVideos(query,per_page=20){
    const res =  await axios.get('https://api.pexels.com/videos/search',{
        params: {query,per_page},
        headers: {Authorization: Pexels_Key}
    })
    return res.data;
}

export async function fetchGifs(query,limit = 20) {
  const res = await axios.get("https://api.giphy.com/v1/gifs/search", {
    params: {
      api_key: Giphy_Key,
      q : query,
      limit,
    },
  });

  return res.data;
}
