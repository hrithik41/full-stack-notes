import { Calendar } from "lucide-react";

export default function NoteCard({ note, isActive, onClick }) {

  const title = note.note_title?.trim() || "Untitled Note";
  const contentPreview = note.note_content?.trim() || "No content...";

  const formattedDate = new Date(note.note_updatedAt).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div
      className={`note-card ${isActive ? "active" : ""}`}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <h4 className="note-card-title">{title}</h4>
      <p className="note-card-preview">
        {contentPreview.length > 60 ? `${contentPreview.slice(0, 60)}...` : contentPreview}
      </p>
      <div className="note-card-footer">
        <Calendar size={12} className="date-icon" />
        <span className="note-card-date">{formattedDate}</span>
      </div>
    </div>
  );
}
