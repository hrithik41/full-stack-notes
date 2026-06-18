import { useState, useEffect, } from "react";
import LoginForm from "./components/auth/loginForm.jsx";
import RegisterForm from "./components/auth/registerForm.jsx";
import Sidebar from "./components/dashboard/sideBar.jsx";
import NoteForm from "./components/dashboard/noteForm.jsx";
import { getNotes, createNote, updateNote, deleteNote } from "./api.js";

export default function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });
  const [screen, setScreen] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? "dashboard" : "login";
  });

  const [notes, setNotes] = useState([]);
  const [activeNoteId, setActiveNoteId] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 400);

    return () => {
      clearTimeout(handler);
    };
  }, [searchQuery]);

  useEffect(() => {
    let active = true;
    if (screen === "dashboard" && user?.user_id) {
      getNotes(user.user_id, debouncedQuery)
        .then((data) => {
          if (active && Array.isArray(data)) {
            setNotes(data);
          } else if (active && data?.error) {
            console.error("Failed to fetch notes:", data.error);
          }
        })
        .catch((err) => {
          console.error("Error fetching notes:", err);
        });
    }
    return () => {
      active = false;
    };
  }, [screen, user, debouncedQuery]);

  const handleSaveNote = async (title, content) => {
    if (!user?.user_id) return;
    try {
      let data;
      if (isCreating) {
        // Create mode
        data = await createNote(title, content, user.user_id);
        if (data && data.note_id) {
          setNotes((prevNotes) => [data, ...prevNotes]);
          setActiveNoteId(data.note_id);
          setIsCreating(false);
        } else {
          throw new Error(data?.error || "Failed to create note");
        }
      } else {
        // Update mode
        data = await updateNote(activeNoteId, title, content, user.user_id);
        if (data && data.note_id) {
          setNotes((prevNotes) =>
            prevNotes.map((note) =>
              note.note_id === activeNoteId ? data : note
            )
          );
        } else {
          throw new Error(data?.error || "Failed to update note");
        }
      }
    } catch (err) {
      console.error("Save note error in App:", err);
      throw err;
    }
  };

  const handleDeleteNote = async (noteId) => {
    if (!user?.user_id) return;
    try {
      const data = await deleteNote(noteId, user.user_id);
      if (data && !data.error) {
        setNotes((prevNotes) => prevNotes.filter((note) => note.note_id !== noteId));
        setActiveNoteId(null);
      } else {
        throw new Error(data?.error || "Failed to delete note");
      }
    } catch (err) {
      console.error("Delete note error in App:", err);
      throw err;
    }
  };

  const handleAuthSuccess = (userData) => {
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
    setScreen("dashboard");
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setNotes([]);
    setActiveNoteId(null);
    setIsCreating(false);
    setSearchQuery("");
    setScreen("login");
  };

  const activeNote = notes.find((note) => note.note_id === activeNoteId) || null;

  return (
    <div className="app-container">
      {screen === "login" && (
        <LoginForm
          onLoginSuccess={handleAuthSuccess}
          onSwitchToRegister={() => setScreen("register")}
        />
      )}

      {screen === "register" && (
        <RegisterForm
          onRegisterSuccess={handleAuthSuccess}
          onSwitchToLogin={() => setScreen("login")}
        />
      )}

      {screen === "dashboard" && (
        <div className={`dashboard-layout ${activeNoteId || isCreating ? "has-active-note" : ""}`}>
          <Sidebar
            user={user}
            notes={notes}
            activeNoteId={activeNoteId}
            onNoteSelect={(id) => {
              setIsCreating(false);
              setActiveNoteId(id);
            }}
            onNewNoteClick={() => {
              setActiveNoteId(null);
              setIsCreating(true);
            }}
            onLogout={handleLogout}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
          <NoteForm
            key={isCreating ? "new-note" : activeNoteId || "empty"}
            note={activeNote}
            isCreating={isCreating}
            onSave={handleSaveNote}
            onDelete={handleDeleteNote}
            onCancel={() => {
              setIsCreating(false);
              setActiveNoteId(null);
            }}
          />
        </div>
      )}
    </div>
  );
}
