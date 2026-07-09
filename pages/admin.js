import { useState, useEffect } from "react";

// Neon Cyber Dark Styles and Keyframe Animations
const styles = `
  @keyframes spaceGradient {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  @keyframes cardSlideUp {
    from { opacity: 0; transform: translateY(40px) scale(0.98); }
    to { opacity: 1; transform: translateY(0) scale(1); }
  }

  @keyframes neonGlow {
    0%, 100% { border-color: #1e293b; box-shadow: 0 20px 50px rgba(0, 0, 0, 0.8); }
    50% { border-color: #0284c7; box-shadow: 0 20px 50px rgba(2, 132, 199, 0.15); }
  }

  .admin-space-bg {
    background: linear-gradient(-45deg, #030712, #0b1528, #1e112a, #020617);
    background-size: 400% 400%;
    animation: spaceGradient 15s ease infinite;
  }

  /* Solid Distinct Dark Carbon Box - Completely different from Home glass style */
  .cyber-admin-box {
    background: #0a0f1d; 
    border: 2px solid #1e293b;
    border-radius: 24px;
    box-shadow: 0 25px 60px rgba(0, 0, 0, 0.8);
    animation: cardSlideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1), neonGlow 8s ease infinite;
  }

  .cyber-input {
    width: 100%;
    background: #111827; 
    border: 1px solid #334155;
    border-radius: 12px;
    padding: 15px 18px;
    color: #ffffff;
    font-size: 16px;
    outline: none;
    box-sizing: border-box;
    transition: all 0.3s cubic-bezier(0.25, 1, 0.5, 1);
  }

  .cyber-input::placeholder {
    color: #4b5563;
  }

  /* Interactive Glowing Input Focus Animation */
  .cyber-input:focus {
    background: #151f32;
    border-color: #38bdf8;
    box-shadow: 0 0 20px rgba(56, 189, 248, 0.25), inset 0 0 8px rgba(56, 189, 248, 0.1);
    transform: translateX(4px);
  }

  .cyber-dropdown option {
    background: #0a0f1d;
    color: #ffffff;
  }

  /* Vibrant Broadcast Button with Slide Hover Effect */
  .cyber-btn {
    width: 100%;
    background: linear-gradient(90deg, #38bdf8 0%, #0284c7 100%);
    color: white;
    border: none;
    border-radius: 12px;
    padding: 16px;
    font-size: 18px;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 4px 20px rgba(2, 132, 199, 0.3);
  }

  .cyber-btn:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 30px rgba(56, 189, 248, 0.5);
    letter-spacing: 0.5px;
  }

  .cyber-btn:active {
    transform: translateY(-1px);
  }
`;

export default function Admin() {
  const [form, setForm] = useState({
    title: "",
    body: "",
    category: "General",
    priority: "Normal",
    publishDate: "",
    image: "",
  });
const [notices, setNotices] = useState([]);
const [editingId, setEditingId] = useState(null);

const loadNotices = async () => {
const res = await fetch("/api/notice");
const data = await res.json();
  setNotices(data);
};

useEffect(() => {
  loadNotices();
}, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const publishNotice = async (e) => {
  e.preventDefault();

  const url = editingId
    ? `/api/notice/${editingId}`
    : "/api/notice";

  const method = editingId ? "PUT" : "POST";

  const res = await fetch(url, {
    method,
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(form),
  });

  if (res.ok) {
    alert(editingId ? "Notice Updated" : "Notice Published");

    setForm({
      title: "",
      body: "",
      category: "General",
      priority: "Normal",
      publishDate: "",
      image: "",
    });

    setEditingId(null);

    loadNotices();

  } else {
    alert("Something went wrong");
  }
};
const deleteNotice = async (id) => {

  if (!confirm("Delete this notice?")) return;

  await fetch(`/api/notice/${id}`, {
    method: "DELETE",
  });

  loadNotices();
};

const editNotice = (notice) => {

  setEditingId(notice.id);

  setForm({
    title: notice.title,
    body: notice.body,
    category: notice.category,
    priority: notice.priority,
    publishDate: notice.publishDate.split("T")[0],
    image: notice.image || "",
  });
};

  return (
    <>
      <style>{styles}</style>
      <div
        className="admin-space-bg"
        style={{
          minHeight: "100vh",
          padding: "60px 20px",
          fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          className="cyber-admin-box"
          style={{
            width: "100%",
            maxWidth: "650px",
            padding: "50px 45px",
            boxSizing: "border-box",
          }}
        >
          {/* Header Section */}
          <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <h1
              style={{
                color: "#ffffff",
                fontSize: "40px",
                fontWeight: "900",
                letterSpacing: "-1.5px",
                margin: "0 0 12px 0",
                background: "linear-gradient(to right, #ffffff, #93c5fd)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              🛠️ Reno Notice Board Admin
            </h1>
            <p style={{ color: "#94a3b8", fontSize: "15px", margin: 0, lineHeight: "1.5" }}>
              Deploy real-time encrypted announcements directly to the terminal feed.
            </p>
          </div>

          {/* Form Fields */}
          <form onSubmit={publishNotice} style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
            
            <div>
              <label style={{ color: "#94a3b8", display: "block", marginBottom: "8px", fontSize: "13px", fontWeight: "600", letterSpacing: "0.5px" }}>NOTICE TITLE</label>
              <input
                className="cyber-input"
                name="title"
                placeholder="Enter alert title..."
                value={form.title}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label style={{ color: "#94a3b8", display: "block", marginBottom: "8px", fontSize: "13px", fontWeight: "600", letterSpacing: "0.5px" }}>DETAILED CONTENT</label>
              <textarea
                className="cyber-input"
                name="body"
                placeholder="Write message payload here..."
                value={form.body}
                onChange={handleChange}
                rows="4"
                style={{ resize: "none", minHeight: "100px" }}
                required
              />
            </div>

            {/* Grid for Dropdowns */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
              <div>
                <label style={{ color: "#94a3b8", display: "block", marginBottom: "8px", fontSize: "13px", fontWeight: "600", letterSpacing: "0.5px" }}>CATEGORY</label>
                <select
                  className="cyber-input cyber-dropdown"
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  style={{ cursor: "pointer" }}
                >
                  <option>General</option>
                  <option>Exam</option>
                  <option>Event</option>
                </select>
              </div>

              <div>
                <label style={{ color: "#94a3b8", display: "block", marginBottom: "8px", fontSize: "13px", fontWeight: "600", letterSpacing: "0.5px" }}>PRIORITY LEVEL</label>
                <select
                  className="cyber-input cyber-dropdown"
                  name="priority"
                  value={form.priority}
                  onChange={handleChange}
                  style={{ cursor: "pointer" }}
                >
                  <option>Normal</option>
                  <option>Urgent</option>
                </select>
              </div>
            </div>

            <div>
              <label style={{ color: "#94a3b8", display: "block", marginBottom: "8px", fontSize: "13px", fontWeight: "600", letterSpacing: "0.5px" }}>TIMESTAMP DATE</label>
              <input
                className="cyber-input"
                type="date"
                name="publishDate"
                value={form.publishDate}
                onChange={handleChange}
                style={{ cursor: "pointer", colorScheme: "dark" }}
                required
              />
            </div>

            <div>
              <label style={{ color: "#94a3b8", display: "block", marginBottom: "8px", fontSize: "13px", fontWeight: "600", letterSpacing: "0.5px" }}>ATTACHMENT URL (OPTIONAL)</label>
              <input
                className="cyber-input"
                name="image"
                placeholder="https://resource.link/image.png"
                value={form.image}
                onChange={handleChange}
              />
            </div>

            <div style={{ marginTop: "10px" }}>
              <button type="submit" className="cyber-btn">
                {editingId ? "Update Notice" : "Publish Notice"}

              </button>
            </div>

          </form>
          <hr
  style={{
    margin: "40px 0",
    border: "1px solid #1e293b",
  }}
/>

<h2
  style={{
    color: "#fff",
    marginBottom: "20px",
    fontSize: "28px",
  }}
>
  📋 Published Notices
</h2>

{notices.length === 0 ? (

  <p style={{ color: "#94a3b8" }}>
    No notices found.
  </p>

) : (

  notices.map((notice) => (

    <div
      key={notice.id}
      style={{
        background: "#111827",
        padding: "20px",
        borderRadius: "12px",
        marginBottom: "20px",
        border: "1px solid #334155",
      }}
    >

      <h3 style={{ color: "#fff" }}>
        {notice.title}
      </h3>

      <p style={{ color: "#cbd5e1" }}>
        {notice.body}
      </p>

      <div
        style={{
          display: "flex",
          gap: "10px",
          marginTop: "15px",
        }}
      >

        <button
          onClick={() => editNotice(notice)}
          style={{
            padding: "10px 16px",
            background: "#0284c7",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          ✏️ Edit
        </button>

        <button
          onClick={() => deleteNotice(notice.id)}
          style={{
            padding: "10px 16px",
            background: "#dc2626",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          🗑 Delete
        </button>

      </div>

    </div>

  ))

)}
        </div>
      </div>
    </>
  );
}