import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/notes"
      );

      setNotes(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  const addNote = async () => {

    if (!title || !content) return;

    const colors = [
      "#1e293b",
      "#0f172a",
      "#312e81",
      "#172554",
      "#1f2937"
    ];

    const randomColor =
      colors[Math.floor(Math.random() * colors.length)];

    try {

      await axios.post(
        "http://localhost:5000/api/notes",
        {
          title,
          content,
          color: randomColor
        }
      );

      setTitle("");
      setContent("");

      fetchNotes();

    } catch (err) {
      console.log(err);
    }
  };

  const deleteNote = async (id) => {

    try {

      await axios.delete(
        `http://localhost:5000/api/notes/${id}`
      );

      fetchNotes();

    } catch (err) {
      console.log(err);
    }
  };

  return (

    <div className="app">

      <div className="container">

        <div className="hero">

          <h1>QuickNotes</h1>

          <p>
            Stylish MERN Notes Application
          </p>

        </div>

        <div className="note-form">

          <input
            type="text"
            placeholder="Enter note title"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
          />

          <textarea
            placeholder="Write your note..."
            value={content}
            onChange={(e) =>
              setContent(e.target.value)
            }
          />

          <button onClick={addNote}>
            Add Note
          </button>

        </div>

        <div className="notes-grid">

          {notes.map((note) => (

            <div
              className="note-card"
              key={note._id}
              style={{
                background: note.color
              }}
            >

              <h2>{note.title}</h2>

              <p>{note.content}</p>

              <button
                className="delete-btn"
                onClick={() =>
                  deleteNote(note._id)
                }
              >
                Delete
              </button>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default App;