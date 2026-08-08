// A cute, simple loading indicator.
// Use while waiting for API responses.
function Loading({ label = "Loading..." }) {
  return (
    <div className="loading-wrap">
      <div className="loading-hearts">
        <span className="loading-heart">♡</span>
        <span className="loading-heart">♡</span>
        <span className="loading-heart">♡</span>
      </div>
      <p className="loading-label">{label}</p>
    </div>
  );
}

export default Loading;
