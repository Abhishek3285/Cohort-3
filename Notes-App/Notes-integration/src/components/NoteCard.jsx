import { Pencil, Trash2, Pin } from "lucide-react";

const NoteCard = ({ note, deleteNote, noteForUpdate }) => {
  return (
    <div
      className="group relative flex flex-col justify-between
      rounded-xl border border-gray-200 bg-white p-5
      shadow-sm transition hover:shadow-md"
    >
      <div>
        <div className="mb-4 flex items-center justify-between">
          <span
            className="rounded-md bg-yellow-100 px-2 py-1
            text-xs font-medium text-yellow-700"
          >
            My Note
          </span>

          <Pin size={17} className="text-gray-400" />
        </div>

        <h2 className="mb-2 text-lg font-semibold text-gray-800">
          {note.title}
        </h2>

        <p className="line-clamp-3 text-sm leading-6 text-gray-500">
          {note.description}
        </p>
      </div>

      <div
        className="mt-5 flex items-center justify-between
        border-t border-gray-100 pt-4"
      >
        <span className="text-xs text-gray-400">
          Note ID: {note._id.slice(-6)}
        </span>

        <div className="flex gap-3">
          <button
            onClick={() => noteForUpdate(note)}
            className="text-blue-500 hover:text-blue-700"
          >
            <Pencil size={17} />
          </button>

          <button
            onClick={() => deleteNote(note._id)}
            className="text-red-500 hover:text-red-700 cursor-pointer"
          >
            <Trash2 size={17} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoteCard;
