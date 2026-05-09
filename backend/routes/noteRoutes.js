const express = require("express");
const router = express.Router();

const Note = require("../models/Note");

// GET ALL NOTES
router.get("/", async (req, res) => {

    const notes = await Note.find();

    res.json(notes);

});

// ADD NOTE
router.post("/", async (req, res) => {

    const newNote = new Note({
        title: req.body.title,
        content: req.body.content,
        color: req.body.color
    });

    const savedNote = await newNote.save();

    res.json(savedNote);

});

// DELETE NOTE
router.delete("/:id", async (req, res) => {

    await Note.findByIdAndDelete(req.params.id);

    res.json({
        message: "Note deleted"
    });

});

module.exports = router;