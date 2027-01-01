const express = require("express");
const NotesModel = require("./models/notes.models");
const connectDb = require("./config/db");
const createNotesController = require("./controllers/notes.controllers");
const notesRoute = require("./routes/notes.route");
const cors = require("cors")
const app = express();
app.use(cors({
  origin:"http://localhost:5173",
}))
app.use(express.json());
connectDb();

app.get("/", (req, res) => {
  res.send("Ok got it");
});

app.use("/notes", notesRoute);
module.exports = app;
