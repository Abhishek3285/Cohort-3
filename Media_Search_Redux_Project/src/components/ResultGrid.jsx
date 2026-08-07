import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchGifs, fetchPhotos, fetchVideos } from "../api/mediaApi";
import ResultCard from "../components/ResultCard";
import {
  setErrors,
  setLoading,
  setResults,
} from "../redux/features/searchSlice";
const ResultGrid = () => {
  const dispatch = useDispatch();
  const { query, activeTab, results, error, loading } = useSelector(
    (store) => store.search,
  );

  useEffect(() => {
    if (!query) return;
    const getData = async () => {
      try {
        dispatch(setLoading());
        let data = [];

        if (activeTab == "photos") {
          let response = await fetchPhotos(query);
          data = response.results.map((item) => ({
            id: item.id,
            type: "photo",
            title: item.alt_description,
            thumbnail: item.urls.small,
            src: item.urls.full,
          }));
        }
        if (activeTab == "video") {
          let response = await fetchVideos(query);
          data = response.videos.map((item) => ({
            id: item.id,
            type: "video",
            title: item.user.name || "video",
            thumbnail: item.image,
            src: item.video_files[0].link,
          }));
        }
        if (activeTab === "gifs") {
          let response = await fetchGifs(query);

          data = response.data.map((item) => ({
            id: item.id,
            type: "gifs",
            title: item.title,
            src: item.images.original.url,
            url: item.url,
          }));
        }
        dispatch(setResults(data));
      } catch (err) {
        dispatch(setErrors(err.message));
      }
    };
    getData();
  }, [query, activeTab, dispatch]);

  if (error) return <h1>Error</h1>;
  if (loading) return <h1>Loading...</h1>;

  return (
    <div className="flex w-full flex-wrap justify-between gap-8 overflow-x-hidden p-10">
      {results.map((item, idx) => {
        return (
          <div key={idx}>
            <ResultCard item={item} />
          </div>
        );
      })}
    </div>
  );
};

export default ResultGrid;
