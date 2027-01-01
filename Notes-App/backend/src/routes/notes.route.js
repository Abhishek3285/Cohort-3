const express = require("express");
const {
  createNotesController,
  getAllNotesController,
  getSingleNoteController,
  updatedNoteController,
  deleteNoteController,
  updateSingleEntityController,
} = require("../controllers/notes.controllers");
const NotesModel = require("../models/notes.models");
const router = express.Router();
//Create
router.post("/create", createNotesController);
// READ - Get all notes

router.get("/allNotes", getAllNotesController);

// READ - Get single notes
router.get("/:id", getSingleNoteController);

//updated via PUT note
router.put("/:id", updatedNoteController);

//update via PATCH sigle Note
router.patch("/:id", updateSingleEntityController);

//Delete note
router.delete("/:id", deleteNoteController);
module.exports = router;
