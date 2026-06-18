import { useState } from "react";
import { Search, LogOut, Plus } from "lucide-react";
import NoteCard from "./NoteCard.jsx";
import Button from "../ui/button.jsx";

export default function Sidebar({
    user,
    notes,
    activeNoteId,
    onNoteSelect,
    onNewNoteClick,
    onLogout,
    searchQuery,
    onSearchChange,
}) {
    // 1. Manage state for sorting notes locally in the sidebar list
    const [sortBy, setSortBy] = useState("newest"); // Options: newest, oldest, alphabetical

    // 2. Derive sorted list of notes based on the chosen sort criteria
    const sortedNotes = [...notes].sort((a, b) => {
        if (sortBy === "newest") {
            return new Date(b.note_updatedAt) - new Date(a.note_updatedAt);
        }
        if (sortBy === "oldest") {
            return new Date(a.note_updatedAt) - new Date(b.note_updatedAt);
        }
        if (sortBy === "alphabetical") {
            return (a.note_title || "").localeCompare(b.note_title || "");
        }
        return 0;
    });

    return (
        <aside className="sidebar">
            {/* 3. User Profile Summary Section */}
            <div className="sidebar-profile">
                <div className="user-info">
                    <div className="avatar">
                        {user?.user_name ? user.user_name.charAt(0).toUpperCase() : "U"}
                    </div>
                    <div className="user-details">
                        <h3>{user?.user_name}</h3>
                        <p>{user?.user_email}</p>
                    </div>
                </div>
                <button className="btn-logout-icon" onClick={onLogout} title="Log Out">
                    <LogOut size={18} />
                </button>
            </div>

            {/* 4. Action Button for spawning a new blank note */}
            <div className="sidebar-actions">
                <Button onClick={onNewNoteClick} className="w-full flex-center gap-2">
                    <Plus size={18} />
                    <span>New Note</span>
                </Button>
            </div>

            {/* 5. Search Bar & Sort selector */}
            <div className="sidebar-controls">
                <div className="search-wrapper">
                    <Search className="search-icon" size={16} />
                    <input
                        type="text"
                        placeholder="Search notes..."
                        value={searchQuery}
                        onChange={(e) => onSearchChange(e.target.value)}
                        className="search-input"
                    />
                </div>

                <div className="sort-wrapper">
                    <select
                        id="sort-select"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="sort-select"
                    >
                        <option value="newest">Sort by: Newest First</option>
                        <option value="oldest">Sort by: Oldest First</option>
                        <option value="alphabetical">Sort by: Alphabetical</option>
                    </select>
                </div>
            </div>

            {/* 6. Render list of NoteCards */}
            <div className="notes-list">
                {sortedNotes.length > 0 ? (
                    sortedNotes.map((note) => (
                        <NoteCard
                            key={note.note_id}
                            note={note}
                            isActive={note.note_id === activeNoteId}
                            onClick={() => onNoteSelect(note.note_id)}
                        />
                    ))
                ) : (
                    <div className="empty-notes-list">
                        <p>
                            {searchQuery
                                ? "No matching notes found"
                                : "No notes yet. Click 'New Note' to start!"}
                        </p>
                    </div>
                )}
            </div>
        </aside>
    );
}
