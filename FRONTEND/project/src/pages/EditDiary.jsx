import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import DiaryForm from "../components/DiaryForm";
import Loading from "../components/Loading";
import { getDiary, updateDiary } from "../services/api";

// Edit Diary page.
function EditDiary() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [diary, setDiary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      setError("");
      try {
        const data = await getDiary(id);
        if (!active) return;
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

  async function handleSubmit(formData) {
    if (saving) return;
    setError("");
    setSuccess("");
    setSaving(true);
    try {
      await updateDiary(id, formData);
      setSuccess("Your diary has been updated ♡");
      setTimeout(() => navigate(`/diary/${id}`), 1200);
    } catch (err) {
      setError(err.message || "Could not save your changes ♡");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="page">
      <Navbar />
      <div className="page-body">
        <div className="form-page-header">
          <h1 className="page-title">Edit Diary ♡</h1>
          <p className="page-subtitle">Refine your little memory ✦</p>
        </div>

        {loading && <Loading label="Opening your diary..." />}

        {error && !loading && <div className="error-banner">{error}</div>}
        {success && !loading && <div className="success-banner">{success}</div>}

        {!loading && diary && (
          <div className="diary-form-card">
            <DiaryForm
              initialData={diary}
              onSubmit={handleSubmit}
              submitLabel="Save Changes ♡"
              showDate={false}
              loading={saving}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default EditDiary;
