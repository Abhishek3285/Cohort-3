import { useDispatch, useSelector } from "react-redux";
import CollectionCard from "../components/CollectionCard";
import { clearCollection } from "../redux/features/collectionSlice";

const CollectionPages = () => {
  const collection = useSelector((state) => state.collection.items);
  const dispatch = useDispatch();

  const clearAll = () => {
    dispatch(clearCollection());
  };
  return (
    <div className=" w-full overflow-auto p-5">
      {collection.length > 0 ? (
        <div className="flex justify-between w-full mb-6">
          <h2 className="text-2xl font-semibold">Your Collection</h2>
          <button
            onClick={() => {
              clearAll();
            }}
            className="bg-red-700 text-white px-4 py-1 rounded font-semibold active:scale-95 cursor-pointer"
          >
            Clear Collection
          </button>
        </div>
      ) : (
        <h2 className="text-4xl font-medium text-center">Collection is Empty</h2>
      )}
      <div className="flex flex-wrap justify-start gap-8 ">
        {collection.map((item, idx) => {
          return (
            <div key={idx}>
              <CollectionCard item={item} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CollectionPages;
