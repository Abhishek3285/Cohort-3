import { useDispatch, useSelector } from "react-redux";
import { setActiveTabs } from "../redux/features/searchSlice";

const Tabs = () => {
  const tabs = ["photos", "video", "gifs"];

  const dispatch = useDispatch();
  const activeTab = useSelector((state) => state.search.activeTab);

  return (
    <div className="flex gap-5 p-5">
      {tabs.map((elem, idx) => {
        return (
          <button
            key={idx}
            className={`${activeTab == elem ? "bg-blue-700" : "bg-gray-500"} px-4 py-2 active:scale-95 cursor-pointer uppercase rounded transition`}
            onClick={() => {
              dispatch(setActiveTabs(elem));
            }}
          >
            {elem}
          </button>
        );
      })}
    </div>
  );
};

export default Tabs;
