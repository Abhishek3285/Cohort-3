import { useDispatch } from "react-redux";
import {
  removeCollection,
  removeToast,
} from "../redux/features/collectionSlice";

const CollectionCard = ({ item }) => {
  const dispatch = useDispatch();

  const removeFromCollection = (item) => {
    dispatch(removeCollection(item.id));
    dispatch(removeToast());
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
            removeFromCollection(item);
          }}
          className="px-3 py-1 font-medium cursor-pointer text-white rounded bg-amber-600"
        >
          remove
        </button>
      </div>
    </div>
  );
};

export default CollectionCard;
