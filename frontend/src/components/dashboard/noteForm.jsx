import { useState } from "react";
import { FileText, Save, Trash2, X, AlertCircle, CheckCircle } from "lucide-react";
import Button from "../ui/button.jsx";

export default function NoteForm({
    note,
    isCreating,
    onSave,
    onDelete,
    onCancel,
}) {
    const [title, setTitle] = useState(note ? note.note_title || "" : "");
    const [content, setContent] = useState(note ? note.note_content || "" : "");
    const [error, setError] = useState("");
    const [statusMessage, setStatusMessage] = useState("");

    if (!note && !isCreating) {
        return (
            <div className="empty-editor-panel">
                <FileText size={64} className="empty-icon" />
                <h2>No Note Selected</h2>
                <p>Choose a note from the sidebar, or create a brand new one to get started.</p>
            </div>
        );
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setStatusMessage("");

        if (!title.trim() && !content.trim()) {
            setError("Both Title and Content are required");
            return;
        }
        if (!title.trim()) {
            setError("Title is required");
            return;
        }
        if (!content.trim()) {
            setError("Content is required");
            return;
        }

        try {
            await onSave(title, content);
            setStatusMessage(isCreating ? "Note created successfully!" : "Note saved successfully!");

            setTimeout(() => setStatusMessage(""), 3000);
        } catch (err) {
            console.error("Save note error:", err);
            setError("Failed to save the note. Please check your server connection.");
        }
    };

    const handleDelete = async () => {
        if (window.confirm("Are you sure you want to delete this note?")) {
            try {
                await onDelete(note.note_id);
            } catch (err) {
                console.error("Delete note error:", err);
                setError("Failed to delete the note.");
            }
        }
    };

    return (
        <div className="editor-panel">
            <div className="editor-header">
                <h2>{isCreating ? "New Note" : "Edit Note"}</h2>
                {isCreating && (
                    <button className="btn-close-icon" onClick={onCancel} title="Cancel">
                        <X size={18} />
                    </button>
                )}
            </div>

            {error && (
                <div className="error-message flex items-center gap-2">
                    <AlertCircle size={16} />
                    <span>{error}</span>
                </div>
            )}

            {statusMessage && (
                <div className="success-message flex items-center gap-2">
                    <CheckCircle size={16} />
                    <span>{statusMessage}</span>
                </div>
            )}

            <form onSubmit={handleSubmit} className="editor-form">
                <div className="form-group">
                    <input
                        type="text"
                        placeholder="Note Title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="editor-title-input"
                        maxLength={100}
                    />
                </div>

                <div className="form-group flex-grow">
                    <textarea
                        placeholder="Start typing your note content here..."
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        className="editor-content-textarea"
                    />
                </div>

                <div className="editor-footer">
                    <span className="char-count">{content.length} characters</span>
                    <div className="editor-actions">
                        {!isCreating && (
                            <button
                                type="button"
                                className="btn-delete flex items-center gap-2"
                                onClick={handleDelete}
                            >
                                <Trash2 size={16} />
                                <span>Delete</span>
                            </button>
                        )}
                        {isCreating && (
                            <Button type="button" variant="link" onClick={onCancel} className="btn-cancel-link">
                                Cancel
                            </Button>
                        )}
                        <Button type="submit" className="flex-center gap-2 btn-save">
                            <Save size={16} />
                            <span>{isCreating ? "Create Note" : "Save Changes"}</span>
                        </Button>
                    </div>
                </div>
            </form>
        </div>
    );
}
