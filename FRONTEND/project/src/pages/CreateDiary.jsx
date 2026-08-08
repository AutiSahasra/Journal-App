import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import DiaryForm from "../components/DiaryForm";
import { createDiary } from "../services/api";

// Create Diary page.
function CreateDiary() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(data) {
    if (loading) return;
    setError("");
    setSuccess("");
    setLoading(true);
    try {
      const res = await createDiary(data);
      setSuccess(res.message || "Your diary entry has been saved ♡");
      // Navigate to dashboard after a short pause.
      setTimeout(() => navigate("/dashboard"), 1200);
    } catch (err) {
      setError(err.message || "Could not save your diary. Please try again ♡");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page">
      <Navbar />
      <div className="page-body">
        <div className="form-page-header">
          <h1 className="page-title">New Diary Entry ♡</h1>
          <p className="page-subtitle">Capture today's little moments ✦</p>
        </div>

        {error && <div className="error-banner">{error}</div>}
        {success && <div className="success-banner">{success}</div>}

        <div className="diary-form-card">
          <DiaryForm
            onSubmit={handleSubmit}
            submitLabel="Save Diary ♡"
            showDate={true}
            loading={loading}
          />
        </div>
      </div>
    </div>
  );
}

export default CreateDiary;
