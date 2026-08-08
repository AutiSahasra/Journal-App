import { useNavigate } from "react-router-dom";

// A single diary card shown on the dashboard.
function DiaryCard({ diary }) {
  const navigate = useNavigate();

  // Build a short preview of the content.
  const preview =
    diary.content && diary.content.length > 120
      ? diary.content.slice(0, 120) + "..."
      : diary.content || "No content";

  return (
    <div className="diary-card" onClick={() => navigate(`/diary/${diary._id}`)}>
      <div className="diary-card-header">
        <span className="diary-card-date">📅 {diary.createdOn}</span>
        <span className="diary-card-sparkle">✦</span>
      </div>

      <p className="diary-card-preview">{preview}</p>

      <div className="diary-card-tags">
        {diary.lesson && (
          <div className="diary-tag diary-tag-lesson">
            <span className="diary-tag-label">Lesson</span>
            <span className="diary-tag-value">{diary.lesson}</span>
          </div>
        )}
        {diary.gratitude && (
          <div className="diary-tag diary-tag-gratitude">
            <span className="diary-tag-label">Gratitude</span>
            <span className="diary-tag-value">{diary.gratitude}</span>
          </div>
        )}
      </div>

      <div className="diary-card-footer">
        <span className="diary-card-read">Read more ♡</span>
      </div>
    </div>
  );
}

export default DiaryCard;
