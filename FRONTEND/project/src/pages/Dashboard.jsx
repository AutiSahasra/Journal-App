import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import DiaryCard from "../components/DiaryCard";
import Loading from "../components/Loading";
import { getDiaries } from "../services/api";

// Dashboard: shows all diaries for the logged-in user.
function Dashboard() {
  const [diaries, setDiaries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const username = localStorage.getItem("user") || "Friend";

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      setError("");
      try {
        const data = await getDiaries();
        if (!active) return;
        // Backend may return an array or an object with a payload array.
        const list = Array.isArray(data) ? data : data.diaries || data.payload || [];
        setDiaries(list);
      } catch (err) {
        if (!active) return;
        if (err.message && err.message.toLowerCase().includes("network")) {
          setError("We couldn't reach your diary right now. Please check your connection ♡");
        } else {
          setError(err.message || "We couldn't reach your diary right now. Please check your connection ♡");
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  }

  return (
    <div className="page">
      <Navbar />
      <div className="page-body">
        <div className="dashboard-header">
          <h1 className="page-title">My Little Diary ♡</h1>
          <p className="dashboard-welcome">Welcome, {username} ♡</p>
          <div className="dashboard-actions">
            <Link to="/create-diary" className="btn btn-primary">
              New Diary ♡
            </Link>
            <button className="btn btn-secondary" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>

        {loading && <Loading label="Opening your diary..." />}

        {error && !loading && <div className="error-banner">{error}</div>}

        {!loading && !error && diaries.length === 0 && (
          <div className="empty-state">
            <div className="empty-state-icon">♡</div>
            <p className="empty-state-text">
              Your diary is waiting for its first little memory ♡
            </p>
            <Link to="/create-diary" className="btn btn-primary">
              Write your first diary
            </Link>
          </div>
        )}

        {!loading && !error && diaries.length > 0 && (
          <div className="diary-grid">
            {diaries.map((d) => (
              <DiaryCard key={d._id} diary={d} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
