import { useDispatch } from "react-redux";
import { addCollection, addedToast } from "../redux/features/collectionSlice";

const ResultCard = ({ item }) => {
  const dispatch = useDispatch();

  const addToCollection = (item) => {
    dispatch(addCollection(item));
    dispatch(addedToast())
  };
  return (
    <div className="w-80 h-80 relative bg-white rounded-xl overflow-hidden">
      <a target="_blank" href={item.url} className="h-full">
        {item.type == "photo" ? (
          <img
            className="h-full w-full objec  object-cover"
            src={item.src}
            alt=""
          />
        ) : (
          ""
        )}
        {item.type == "video" ? (
          <video
            className="h-full w-full objec  object-cover"
            autoPlay
            muted
            loop
            src={item.src}
          ></video>
        ) : (
          ""
        )}
        {item.type == "gifs" ? (
          <img className="h-full w-full  object-cover" src={item.src} alt="" />
        ) : (
          ""
        )}
      </a>
      <div
        id="bottom"
        className=" flex justify-between items-center h-[20%] w-full px-6 py-10 absolute bottom-0 text-white gap-2"
      >
        <h2 className="text-lg h-14 overflow-hidden font-semibold capitalize">
          {item.title}
        </h2>

        <button
          onClick={() => {
            addToCollection(item);
          }}
          className="px-3 py-1 font-medium cursor-pointer text-white rounded bg-amber-600"
        >
          save
        </button>
      </div>
    </div>
  );
};

export default ResultCard;
