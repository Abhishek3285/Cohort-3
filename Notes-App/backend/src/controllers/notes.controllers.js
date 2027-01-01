const NotesModel = require("../models/notes.models");

const createNotesController = async (req, res) => {
  try {
    let { title, description } = req.body;
    let newNote = await NotesModel.create({
      title,
      description,
    });
    return res.status(201).json({
      message: "Note created successfully",
      data: newNote,
    });
  } catch (error) {
    return res.status(500).json({
      message:"Internal server error"
    })
  }
};

const getAllNotesController = async (req, res) => {
  try {
    const allNotes = await NotesModel.find();
    res.status(200).json({
      message: "All Noted fetched",
      data: allNotes,
    });
  } catch (error) {
    return res.status(500).json({
      message:"Internal server error"
    })
  }
};

const getSingleNoteController = async (req, res) => {
  try {
    let noteId = req.params.id;
    let note = await NotesModel.findById(noteId);

    res.status(200).json({
      message: "Single Note fetched successfully",
      data: note,
    });
  } catch (error) {
    return res.status(500).json({
      message:"Internal server error"
    })
  }
};

const updatedNoteController = async (req, res) => {
  try {
    let noteId = req.params.id;
    let body = req.body;

    let updatedNote = await NotesModel.findByIdAndUpdate(noteId, body, {
      new: true,
    });
    return res.status(200).json({
      message: "Note Updated successfully",
      data: updatedNote,
    });
  } catch (error) {
    return res.status(500).json({
      message:"Internal server error",
    })
  }
}

const updateSingleEntityController = async (req, res) => {
  try {
    let noteId = req.params.id;
    let body = req.body;

    let updateSingleEntity = await NotesModel.findByIdAndUpdate(noteId, body, {
      new: true,
    });
    return res.status(200).json({
      message: "Updated single entity",
      data: updateSingleEntity,
    });
  } catch (error) {
    return res.status(500).json({
      message:"Internal server error"
    })
  }
}


const deleteNoteController = async (req, res) => {
  try {
    let noteId = req.params.id;
    let deleteNote = await NotesModel.findByIdAndDelete(noteId);
    return res.status(200).json({
      message: "Deleted note successfully",
      data: deleteNote,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

module.exports = {
  createNotesController,
  getAllNotesController,
  getSingleNoteController,
  updatedNoteController,
  deleteNoteController,
  updateSingleEntityController,
};
