import axios from "axios";
import { useEffect, useState } from "react";
import NoteCard from "./components/NoteCard";
const App = () => {
  const [allNotes, setAllNotes] = useState([]);
  const [updateNoteId, setUpdateNoteId] = useState(null);
  const [formValues, setFormValues] = useState({
    title: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (updateNoteId) {
      //api call for update note
      let res = await axios.put(
        `http://localhost:3000/notes/${updateNoteId}`,
        formValues,
      );
      console.log(res);
      setUpdateNoteId(null);
    } else {
      //api call for create note
      let res = await axios.post(
        "http://localhost:3000/notes/create",
        formValues,
      );
      console.log(res);
    }

    setFormValues({
      title: "",
      description: "",
    });
    getAllNotes();
  };

  let getAllNotes = async () => {
    try {
      let res = await axios.get("http://localhost:3000/notes/allNotes");
      setAllNotes(res.data.data);
    } catch (error) {
      console.log("Error in getting all notes api", error);
    }
  };
  useEffect(() => {
    getAllNotes();
  }, []);

  let deleteNote = async (id) => {
    try {
      let res = await axios.delete(`http://localhost:3000/notes/${id}`);
      console.log(res);
      getAllNotes();
    } catch (error) {
      console.log("error in delete note", error);
    }
  };

  let noteForUpdate = (note) => {
    console.log(note);
    setUpdateNoteId(note._id);
    setFormValues({
      title: note.title,
      description: note.description,
    });
  };

  return (
    <div className="min-h-screen p-5 bg-black flex flex-col text-white gap-6">
      <h1 className="text-3xl font-semibold ">Notes-App</h1>
      <form
        onSubmit={handleSubmit}
        className=" flex flex-col w-70 p-5 gap-10 border rounded-xl"
      >
        <input
          onChange={handleChange}
          name="title"
          value={formValues.title}
          className="p-2 border-2 rounded outline"
          type="text"
          placeholder="Title"
        />
        <input
          onChange={handleChange}
          name="description"
          value={formValues.description}
          className="p-2 border-2 rounded outline"
          type="text"
          placeholder="Description"
          minLength={20}
          required
        />
        <button className="p-2 rounded border-2 cursor-pointer bg-amber-700 text-lg font-semibold ">
          {updateNoteId ? "Update note" : "Add note"}
        </button>
      </form>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {allNotes.map((val) => {
          return (
            <NoteCard
              key={val._id}
              note={val}
              noteForUpdate={noteForUpdate}
              deleteNote={deleteNote}
            />
          );
        })}
      </div>
    </div>
  );
};

export default App;
