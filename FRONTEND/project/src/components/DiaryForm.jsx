// A reusable form used by both CreateDiary and EditDiary.
// Props:
//   initialData -> { createdOn, content, lesson, gratitude } (optional)
//   onSubmit    -> async function called with form data
//   submitLabel -> text for the submit button
//   showDate    -> whether the date field is editable (false on edit page)
//   loading     -> disables the button while a request is in progress
function DiaryForm({ initialData = {}, onSubmit, submitLabel = "Save", showDate = true, loading = false }) {
  // Default date to today in DD/MM/YYYY format (matches backend style).
  function todayDDMMYYYY() {
    const d = new Date();
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
  }

  const createdOn = initialData.createdOn || todayDDMMYYYY();
  const content = initialData.content || "";
  const lesson = initialData.lesson || "";
  const gratitude = initialData.gratitude || "";

  function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      content: formData.get("content"),
      lesson: formData.get("lesson"),
      gratitude: formData.get("gratitude"),
    };
    if (showDate) {
      data.createdOn = formData.get("createdOn");
    }
    onSubmit(data);
  }

  return (
    <form className="diary-form" onSubmit={handleSubmit}>
      {showDate && (
        <div className="form-group">
          <label htmlFor="createdOn">Date ♡</label>
          <input
            id="createdOn"
            name="createdOn"
            type="text"
            defaultValue={createdOn}
            placeholder="DD/MM/YYYY"
          />
        </div>
      )}

      <div className="form-group">
        <label htmlFor="content">Your thoughts ♡</label>
        <textarea
          id="content"
          name="content"
          defaultValue={content}
          rows="8"
          placeholder="Dear diary, today I..."
          required
        ></textarea>
      </div>

      <div className="form-group">
        <label htmlFor="lesson">Lesson learned ✦</label>
        <input
          id="lesson"
          name="lesson"
          type="text"
          defaultValue={lesson}
          placeholder="What did you learn today?"
        />
      </div>

      <div className="form-group">
        <label htmlFor="gratitude">Gratitude ♡</label>
        <textarea
          id="gratitude"
          name="gratitude"
          defaultValue={gratitude}
          rows="3"
          placeholder="What are you grateful for?"
        ></textarea>
      </div>

      <button type="submit" className="diary-form-submit" disabled={loading}>
        {loading ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}

export default DiaryForm;
