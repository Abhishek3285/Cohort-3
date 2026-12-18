import { useState } from "react";
import Form from "./components/Form";
import Navbar from "./components/Navbar";
import UsersCard from "./components/UsersCard";

const App = () => {
  const [toggle, setToggle] = useState(false);
  const [users, setUsers] = useState([]);
  return (
    <div className="h-screen p-2 bg-gray-300 flex flex-col gap-4">
      <Navbar setToggle={setToggle} />
      {toggle ? (
        <div className="flex gap-4">
          {users.map((elem) => (
            <UsersCard users={elem} setToggle={setToggle} />
          ))}
        </div>
      ) : (
        <div>
          <Form setUsers={setUsers} setToggle={setToggle} />
        </div>
      )}
    </div>
  );
};

export default App;
