import React, { useState, useEffect, useRef } from "react";
import { IoEyeOutline } from "react-icons/io5";
import { TbFileText } from "react-icons/tb";
import { MdOutlineEvent, MdEdit, MdDelete, MdArchive } from "react-icons/md";
import { IoCloseCircle, IoAdd, IoWarning } from "react-icons/io5";
import Modal from "../components/modal.tsx";
import "../styles/dashboard.css";

interface Event {
  _id: string;
  name: string;
  when: string;
  time: string;
  location: string;
}

interface Post {
  _id: string;
  eventId: string;
  eventName: string;
  eventDate: string;
  details: string;
  image: string;
  location: string;
  time: string;
  archived: boolean;
  createdAt: string;
}

type Tab = "overview" | "events" | "post";

function authHeaders() {
  const token = localStorage.getItem("token");
  return { "Content-Type": "application/json", Authorization: `Bearer ${token}` };
}

// Overview Tab
function OverviewTab({ events, posts }: { events: Event[]; posts: Post[] }) {
  const activePosts = posts.filter((p) => !p.archived);

  return (
    <div className="tab-content">
      <div className="overview-badges">
        <span className="badge">POST <strong>{activePosts.length}</strong></span>
        <span className="badge">EVENTS <strong>{events.length}</strong></span>
      </div>

      <div className="overview-grid">
        {events.length === 0 && (
          <p style={{ fontSize: "0.85em", opacity: 0.55, gridColumn: "1/-1", padding: "1em 0" }}>
            No events yet. Add one in the Events tab.
          </p>
        )}
        {events.map((ev) => {
          const linked = posts.find((p) => p.eventId === ev._id && !p.archived);
          return (
            <div key={ev._id} className="overview-card">
              <div className="overview-card-img">
                {linked?.image
                  ? <img src={linked.image} alt={ev.name} />
                  : <span>No image</span>
                }
              </div>
              <div className="overview-card-info">
                <h3>{ev.name}</h3>
                <p>{ev.when}</p>
                <span className="highlights-label">Events Highlights</span>
                {linked && (
                  <span className="details-preview">
                    {linked.details.slice(0, 80)}{linked.details.length > 80 ? "…" : ""}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Events Tab
function EventsTab({ events, onRefresh }: { events: Event[]; onRefresh: () => void }) {
  const [showModal, setShowModal] = useState(false);
  const [editTarget, setEditTarget] = useState<Event | null>(null);
  const [form, setForm] = useState({ name: "", when: "", time: "", location: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function openAdd() {
    setForm({ name: "", when: "", time: "", location: "" });
    setEditTarget(null);
    setError(null);
    setShowModal(true);
  }

  function openEdit(ev: Event) {
    setForm({ name: ev.name, when: ev.when, time: ev.time, location: ev.location });
    setEditTarget(ev);
    setError(null);
    setShowModal(true);
  }

  async function handleSave() {
    if (!form.name || !form.when || !form.time || !form.location) {
      setError("All fields are required.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const url = editTarget ? `/api/events/${editTarget._id}` : "/api/events";
      const method = editTarget ? "PUT" : "POST";
      const res = await fetch(url, { method, headers: authHeaders(), body: JSON.stringify(form) });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.message || "Failed to save event.");
      }
      setShowModal(false);
      onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error saving.");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this event? Any linked posts will also be deleted.")) return;
    await fetch(`/api/events/${id}`, { method: "DELETE", headers: authHeaders() });
    onRefresh();
  }

  return (
    <div className="tab-content">
      <div className="events-badge-row">
        <span className="badge">EVENTS <strong>{events.length}</strong></span>
      </div>

      <div className="events-table-wrapper">
        <table className="events-table">
          <thead>
            <tr>
              <th>EVENT</th>
              <th>WHEN</th>
              <th>TIME</th>
              <th>LOCATION</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {events.length === 0 && (
              <tr><td colSpan={5} className="empty-row">No events yet.</td></tr>
            )}
            {events.map((ev) => (
              <tr key={ev._id}>
                <td>{ev.name}</td>
                <td>{ev.when}</td>
                <td>{ev.time}</td>
                <td>{ev.location}</td>
                <td>
                  <div className="row-actions">
                    <button onClick={() => openEdit(ev)} aria-label="Edit"><MdEdit size={18} /></button>
                    <button onClick={() => handleDelete(ev._id)} aria-label="Delete"><MdDelete size={18} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="tab-footer">
        <button className="add-btn" onClick={openAdd}><IoAdd size={18} /> ADD</button>
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
        <div className="modal-inner">
          <div className="modal-head">
            <h3>{editTarget ? "EDIT EVENT" : "ADD EVENT"}</h3>
            <button onClick={() => setShowModal(false)} aria-label="Close">
              <IoCloseCircle size={26} />
            </button>
          </div>
          <div className="modal-form">
            <label>Event's Name:</label>
            <input type="text" value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Bangus Festival" />
            <label>When:</label>
            <input type="date" value={form.when}
              onChange={(e) => setForm({ ...form, when: e.target.value })} />
            <label>Time:</label>
            <input type="time" value={form.time}
              onChange={(e) => setForm({ ...form, time: e.target.value })} />
            <label>Location:</label>
            <input type="text" value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              placeholder="e.g. Barangay Poblacion" />
            {error && <p className="error-msg">{error}</p>}
          </div>
          <div className="modal-footer">
            <button className="add-btn" onClick={handleSave} disabled={loading}>
              {loading ? "Saving…" : editTarget ? "UPDATE" : "ADD"}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

// Post Tab
function PostTab({ events, posts, onRefresh }: { events: Event[]; posts: Post[]; onRefresh: () => void }) {
  const [selectedEventId, setSelectedEventId] = useState("");
  const [details, setDetails] = useState("");
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [editTarget, setEditTarget] = useState<Post | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const activePosts = posts.filter((p) => !p.archived);
  const selectedEvent = events.find((e) => e._id === selectedEventId);

  const existingPost = selectedEventId
    ? activePosts.find(
        (p) => p.eventId === selectedEventId && p._id !== editTarget?._id
      )
    : undefined;

  const isDuplicate = !editTarget && !!existingPost;

  function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) setError("Image is large — consider one under 2 MB.");
    const reader = new FileReader();
    reader.onloadend = () => setImage(reader.result as string);
    reader.readAsDataURL(file);
  }

  async function handlePost() {
    if (!selectedEventId || !details.trim()) {
      setError("Please select an event and enter details.");
      return;
    }

    if (isDuplicate) {
      setError(`A post for "${selectedEvent?.name}" already exists. Edit the existing post instead.`);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const payload = {
        eventId: selectedEventId,
        eventName: selectedEvent?.name ?? "",
        eventDate: selectedEvent?.when ?? "",
        details,
        image,
        archived: false,
      };
      const url = editTarget ? `/api/posts/${editTarget._id}` : "/api/posts";
      const method = editTarget ? "PUT" : "POST";
      const res = await fetch(url, { method, headers: authHeaders(), body: JSON.stringify(payload) });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.message || "Failed to post.");
      }
      setSuccess(true);
      setSelectedEventId("");
      setDetails("");
      setImage("");
      setEditTarget(null);
      onRefresh();
      setTimeout(() => setSuccess(false), 2500);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error posting.");
    } finally {
      setLoading(false);
    }
  }

  async function handleArchive(id: string) {
    await fetch(`/api/posts/${id}`, {
      method: "PUT",
      headers: authHeaders(),
      body: JSON.stringify({ archived: true }),
    });
    onRefresh();
  }

  async function handleDelete(id: string) {
    if (!confirm("Permanently delete this post?")) return;
    await fetch(`/api/posts/${id}`, { method: "DELETE", headers: authHeaders() });
    onRefresh();
  }

  function startEdit(post: Post) {
    setEditTarget(post);
    setSelectedEventId(post.eventId);
    setDetails(post.details);
    setImage(post.image ?? "");
    setError(null);
    setSuccess(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancelEdit() {
    setEditTarget(null);
    setSelectedEventId("");
    setDetails("");
    setImage("");
    setError(null);
  }

  return (
    <div className="tab-content">
      <div className="post-badge-row">
        <span className="badge">POSTS <strong>{activePosts.length}</strong></span>
      </div>

      <div className="post-form-card">
        <div className="form-row">
          <label>Event's Name:</label>
          <select value={selectedEventId} onChange={(e) => {
            setSelectedEventId(e.target.value);
            setError(null);
          }}>
            <option value="">-- Select an Event --</option>
            {events.map((ev) => (
              <option key={ev._id} value={ev._id}>{ev.name}</option>
            ))}
          </select>
        </div>

        {/* Duplicate warning — shown when the selected event already has an active post */}
        {isDuplicate && existingPost && (
          <div className="duplicate-warning">
            <IoWarning size={18} style={{ flexShrink: 0 }} />
            <span>
              A post for <strong>"{existingPost.eventName}"</strong> already exists.
            </span>
          </div>
        )}

        <div className="form-row">
          <label>Event's Date:</label>
          <input type="text" value={selectedEvent?.when ?? ""} readOnly
            placeholder="Auto-filled when event is selected" />
        </div>

        <div className="form-row image-row">
          <div className="form-col">
            <label>Event's Details:</label>
            <textarea value={details} onChange={(e) => setDetails(e.target.value)}
              rows={4} placeholder="Enter event highlights and details…" />
          </div>
          <div className="image-upload-box" onClick={() => fileRef.current?.click()}
            role="button" aria-label="Upload event image">
            {image ? (
              <img src={image} alt="preview"
                style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "8px" }} />
            ) : (
              <span>+<br />Image</span>
            )}
            <input ref={fileRef} type="file" accept="image/*"
              onChange={handleImageUpload} style={{ display: "none" }} />
          </div>
        </div>

        {error && <p className="error-msg">{error}</p>}
        {success && <p className="success-msg">✓ {editTarget ? "Updated" : "Posted"} successfully!</p>}

        <div className="post-btn-row">
          <button
            className="post-btn"
            onClick={handlePost}
            disabled={loading || isDuplicate}
          >
            {loading ? "Saving…" : editTarget ? "UPDATE" : "POST"}
          </button>
          {editTarget && (
            <button className="cancel-btn" onClick={cancelEdit}>Cancel</button>
          )}
        </div>
      </div>

      {activePosts.length > 0 && (
        <div className="post-list">
          <h4>Published Posts</h4>
          {activePosts.map((post) => (
            <div key={post._id} className="post-list-item">
              <div className="post-list-info">
                <strong>{post.eventName}</strong>
                <span>{post.eventDate}</span>
                <p>{post.details.slice(0, 80)}{post.details.length > 80 ? "…" : ""}</p>
              </div>
              <div className="post-list-actions">
                <button onClick={() => startEdit(post)} aria-label="Edit post"><MdEdit size={18} /></button>
                <button onClick={() => handleArchive(post._id)} aria-label="Archive post"><MdArchive size={18} /></button>
                <button onClick={() => handleDelete(post._id)} aria-label="Delete post"><MdDelete size={18} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Main Dashboard
function Dashboard() {
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [events, setEvents] = useState<Event[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);

  async function fetchData() {
    try {
      const headers = authHeaders();
      const [evRes, posRes] = await Promise.all([
        fetch("/api/events", { headers }),
        fetch("/api/posts",  { headers }),
      ]);
      if (evRes.ok)  setEvents(await evRes.json());
      if (posRes.ok) setPosts(await posRes.json());
    } catch (err) {
      console.error("Dashboard fetch failed:", err);
    }
  }

  useEffect(() => { fetchData(); }, []);

  return (
    <div className="dashboard-wrapper">
      <main className="dashboard-main">
        <aside className="dashboard-sidebar">
          <span className="sidebar-label">Menu</span>
          <button className={`sidebar-tab ${activeTab === "overview" ? "active" : ""}`}
            onClick={() => setActiveTab("overview")}>
            <IoEyeOutline size={18} /> OVERVIEW
          </button>
          <button className={`sidebar-tab ${activeTab === "post" ? "active" : ""}`}
            onClick={() => setActiveTab("post")}>
            <TbFileText size={18} /> POST
          </button>
          <button className={`sidebar-tab ${activeTab === "events" ? "active" : ""}`}
            onClick={() => setActiveTab("events")}>
            <MdOutlineEvent size={18} /> EVENTS
          </button>
        </aside>

        <section className="dashboard-content">
          {activeTab === "overview" && <OverviewTab events={events} posts={posts} />}
          {activeTab === "events"   && <EventsTab events={events} onRefresh={fetchData} />}
          {activeTab === "post"     && <PostTab events={events} posts={posts} onRefresh={fetchData} />}
        </section>
      </main>
    </div>
  );
}

export default Dashboard;