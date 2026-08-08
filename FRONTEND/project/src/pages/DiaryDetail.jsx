import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Loading from "../components/Loading";
import ConfirmModal from "../components/ConfirmModal";
import { getDiary, deleteDiary } from "../services/api";

// Diary Detail page.
function DiaryDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [diary, setDiary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      setError("");
      try {
        const data = await getDiary(id);
        if (!active) return;
        // Backend may return the diary directly or wrapped.
        const d = data.diary || data.payload || data;
        setDiary(d);
      } catch (err) {
        if (!active) return;
        setError(err.message || "We couldn't open this diary entry ♡");
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [id]);

  async function handleDelete() {
    setDeleting(true);
    try {
      await deleteDiary(id);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Could not delete this diary ♡");
      setShowModal(false);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="page">
      <Navbar />
      <div className="page-body">
        <div className="detail-header">
          <Link to="/dashboard" className="btn btn-secondary">
            Back to Diary
          </Link>
        </div>

        {loading && <Loading label="Opening this memory..." />}

        {error && !loading && <div className="error-banner">{error}</div>}

        {!loading && !error && diary && (
          <div className="diary-detail-card">
            <div className="diary-detail-date">
              <span className="diary-detail-date-icon">📅</span>
              <span>{diary.createdOn}</span>
            </div>

            <div className="diary-detail-section">
              <h3 className="diary-detail-label">My thoughts ♡</h3>
              <p className="diary-detail-content">{diary.content}</p>
            </div>

            {diary.lesson && (
              <div className="diary-detail-section diary-detail-lesson">
                <h3 className="diary-detail-label">Lesson learned ✦</h3>
                <p>{diary.lesson}</p>
              </div>
            )}

            {diary.gratitude && (
              <div className="diary-detail-section diary-detail-gratitude">
                <h3 className="diary-detail-label">Gratitude ♡</h3>
                <p>{diary.gratitude}</p>
              </div>
            )}

            <div className="diary-detail-actions">
              <Link to={`/diary/${id}/edit`} className="btn btn-primary">
                Edit
              </Link>
              <button className="btn btn-danger" onClick={() => setShowModal(true)}>
                Delete
              </button>
            </div>
          </div>
        )}
      </div>

      {showModal && (
        <ConfirmModal
          message="Are you sure you want to delete this memory? ♡"
          onConfirm={handleDelete}
          onCancel={() => setShowModal(false)}
          loading={deleting}
        />
      )}
    </div>
  );
}

export default DiaryDetail;
