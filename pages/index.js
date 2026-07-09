import { useEffect, useState } from "react";
import Link from "next/link";

// Synchronized Cyber Dark Animations
const styles = `
  @keyframes spaceGradient {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  @keyframes float {
    0% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-8px) rotate(3deg); }
    100% { transform: translateY(0px) rotate(0deg); }
  }

  @keyframes ring {
    0% { transform: rotate(0); }
    50% { transform: rotate(0); }
    100% { transform: rotate(0); }
    5%, 15%, 25% { transform: rotate(10deg); }
    10%, 20%, 30% { transform: rotate(-10deg); }
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(25px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes ambientGlow {
    0%, 100% { transform: translate(-50%, -50%) scale(0.95); opacity: 0.15; }
    50% { transform: translate(-50%, -50%) scale(1.05); opacity: 0.25; }
  }

  .admin-space-bg {
    background: linear-gradient(-45deg, #030712, #0b1528, #1e112a, #020617);
    background-size: 400% 400%;
    animation: spaceGradient 15s ease infinite;
  }

  /* Solid Premium Dark Cards matching the Admin module */
  .cyber-display-card {
    background: #0a0f1d;
    border: 1px solid #1e293b;
    box-shadow: 0 20px 45px rgba(0, 0, 0, 0.6);
    transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .cyber-display-card:hover {
    transform: translateY(-5px);
    border-color: #334155;
    box-shadow: 0 25px 55px rgba(56, 189, 248, 0.15);
  }

  .bell-animation {
    animation: ring 3s ease infinite, float 4s ease-in-out infinite alternate;
    display: inline-block;
  }
`;

export default function Home() {
const [notices, setNotices] = useState([]);
const [search, setSearch] = useState("");
const [filter, setFilter] = useState("All");

  useEffect(() => {
    fetch("/api/notice")
      .then((res) => res.json())
      .then((data) => setNotices(data));
  }, []);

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
          style={{
            width: "100%",
            maxWidth: "900px",
            animation: "fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
        <div
  style={{
    display: "flex",
    justifyContent: "flex-end",
    marginBottom: "20px",
  }}
>
  <Link href="/admin">
    <button
      style={{
        padding: "10px 20px",
        background: "#2563eb",
        color: "#fff",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        fontWeight: "600",
      }}
    >
      🔐 Admin
    </button>
  </Link>
</div>


          {/* Main Title Section */}
          <div style={{ textAlign: "center", marginBottom: "50px" }}>
            <h1
              style={{
                color: "#ffffff",
                fontSize: "50px",
                fontWeight: "900",
                letterSpacing: "-1.5px",
                marginBottom: "12px",
                background: "linear-gradient(to right, #ffffff, #93c5fd, #c084fc)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              📢  Reno University Notice Board
            </h1>
            <p
              style={{
                color: "#94a3b8",
                fontSize: "18px",
                fontWeight: "400",
                margin: 0,
              }}
            >
              Real-time terminal updates and active network broadway alerts.
            </p>
          </div>
          <div
  style={{
    marginBottom: "30px",
  }}
>
  <input
    type="text"
    placeholder="🔍 Search Notice..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    style={{
      width: "100%",
      padding: "15px",
      borderRadius: "12px",
      border: "1px solid #374151",
      background: "#111827",
      color: "#fff",
      fontSize: "16px",
      outline: "none",
      boxSizing: "border-box",
    }}
  />
</div>
<div
  style={{
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
    marginBottom: "30px",
  }}
>
  {["All", "General", "Exam", "Event"].map((item) => (
    <button
      key={item}
      onClick={() => setFilter(item)}
      style={{
        padding: "10px 18px",
        border: "none",
        borderRadius: "10px",
        cursor: "pointer",
        fontWeight: "600",
        background: filter === item ? "#38bdf8" : "#1f2937",
        color: "white",
        transition: "0.3s",
      }}
    >
      {item}
    </button>
  ))}
</div>

          {/* Conditional Rendering logic */}
          {notices.length === 0 ? (
            /* Empty State matching the Cyber-Dark tone */
            <div
              className="cyber-display-card"
              style={{
                position: "relative",
                padding: "80px 40px",
                borderRadius: "24px",
                textAlign: "center",
                overflow: "hidden",
              }}
            >
              {/* Core Dynamic Light Burst */}
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  width: "350px",
                  height: "350px",
                  background: "radial-gradient(circle, rgba(56,189,248,0.15) 0%, rgba(0,0,0,0) 70%)",
                  transform: "translate(-50%, -50%)",
                  zIndex: 0,
                  pointerEvents: "none",
                  animation: "ambientGlow 5s infinite ease-in-out",
                }}
              />

              <div style={{ position: "relative", zIndex: 1 }}>
                <div 
                  className="bell-animation" 
                  style={{ 
                    fontSize: "70px", 
                    marginBottom: "24px",
                    filter: "drop-shadow(0 0 20px rgba(56, 189, 248, 0.4))"
                  }}
                >
                  🔔
                </div>
                <h2
                  style={{
                    color: "#ffffff",
                    fontSize: "26px",
                    fontWeight: "800",
                    marginBottom: "12px",
                    letterSpacing: "-0.5px",
                  }}
                >
                  All Caught Up!
                </h2>
                <p
                  style={{
                    color: "#64748b",
                    fontSize: "16px",
                    maxWidth: "400px",
                    margin: "0 auto",
                    lineHeight: "1.6",
                  }}
                >
                  The terminal matrix is currently silent. Active broadcasts will appear instantly right here.
                </p>
              </div>
            </div>
          ) : (
            /* Main List Container */
            <div
              style={{
                display: "grid",
                gap: "24px",
                gridTemplateColumns: "1fr",
              }}
            >
{notices
  .filter((notice) => {
    const matchesSearch =
      notice.title.toLowerCase().includes(search.toLowerCase()) ||
      notice.category.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || notice.category === filter;

    return matchesSearch && matchesFilter;
  })
  .map((notice, index) => {
    const isUrgent = notice.priority === "Urgent";

    return (
      <div
        key={notice.id}
        className="cyber-display-card"
        style={{
          padding: "35px",
          borderRadius: "20px",
          borderLeft: isUrgent
            ? "5px solid #ef4444"
            : "5px solid #38bdf8",
          animation: `fadeIn 0.5s cubic-bezier(0.16,1,0.3,1) ${
            index * 0.08
          }s backwards`,
        }}
      >
        <h2
          style={{
            color: "#fff",
            fontSize: "24px",
            fontWeight: "700",
            marginBottom: "14px",
          }}
        >
          {notice.title}
        </h2>

        <p
          style={{
            color: "#cbd5e1",
            lineHeight: "1.7",
            marginBottom: "24px",
          }}
        >
          {notice.body}
        </p>

        <div
          style={{
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
          }}
        >
          <span
            style={{
              background: "rgba(56,189,248,.08)",
              color: "#38bdf8",
              padding: "6px 14px",
              borderRadius: "8px",
              fontSize: "13px",
            }}
          >
            📁 {notice.category}
          </span>

          <span
            style={{
              background: isUrgent
                ? "rgba(239,68,68,.08)"
                : "rgba(34,197,94,.08)",
              color: isUrgent ? "#f87171" : "#4ade80",
              padding: "6px 14px",
              borderRadius: "8px",
              fontSize: "13px",
            }}
          >
            {isUrgent ? "🚨 Urgent" : "✅ Normal"}
          </span>

          <span
            style={{
              background: "#374151",
              color: "#fff",
              padding: "6px 14px",
              borderRadius: "8px",
              fontSize: "13px",
            }}
          >
            📅 {new Date(notice.publishDate).toLocaleDateString()}
          </span>
        </div>

        {notice.image && (
          <img
            src={notice.image}
            alt="Notice"
            style={{
              width: "100%",
              marginTop: "20px",
              borderRadius: "12px",
            }}
          />
        )}
      </div>
    );
  })}
            </div>
          )}
        </div>
      </div>
    </>
  );
}