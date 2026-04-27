import "../styles/index.css";
import "../styles/home.css";
import Modal from "../components/modal.tsx";
import { useState, useEffect } from "react";
import { IoCloseCircle } from "react-icons/io5";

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
}

function Home() {
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    async function loadPosts() {
      try {
        const res = await fetch("/api/posts/public");
        if (res.ok) setPosts(await res.json());
      } catch (err) {
        console.error("Failed to load posts:", err);
      }
    }
    loadPosts();
  }, []);

  return (
    <main>
      <section className="home">
        <div className="welcome">
          <h2>Welcome to Poblacion</h2>
        </div>
        <div className="descriptions">
          <h2>We are here to help you In Every Events or Announcement</h2>
        </div>
      </section>

      <section className="events-grid">
        {posts.length === 0 && (
          <p className="no-events-msg">No events posted yet.</p>
        )}
        {posts.map((post) => (
          <div
            key={post._id}
            className="event-card"
            onClick={() => setSelectedPost(post)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && setSelectedPost(post)}
            aria-label={`View details for ${post.eventName}`}
          >
            <div className="event-card-img">
              {post.image
                ? <img src={post.image} alt={post.eventName} />
                : <span>No image</span>
              }
            </div>
            <div className="event-card-info">
              <h3>{post.eventName}</h3>
              <p>{post.eventDate}</p>
              <span className="highlights-label">Events Highlights</span>
            </div>
          </div>
        ))}
      </section>

      {/* size="large" gives the detail modal more room */}
      <Modal
        isOpen={selectedPost !== null}
        onClose={() => setSelectedPost(null)}
        size="large"
      >
        {selectedPost && (
          <div className="event-detail-inner">
            <div className="detail-modal-head">
              <div className="detail-modal-head-text">
                <h2>{selectedPost.eventName}</h2>
                <p>{selectedPost.eventDate}</p>
              </div>
              <button
                className="detail-modal-close"
                onClick={() => setSelectedPost(null)}
                aria-label="Close"
              >
                <IoCloseCircle size={28} />
              </button>
            </div>

            {selectedPost.image && (
              <div className="event-detail-image">
                <img src={selectedPost.image} alt={selectedPost.eventName} />
              </div>
            )}

            <div className="event-detail-body">
              <h4>Event's Highlights</h4>
              <p>{selectedPost.details}</p>
            </div>

            {(selectedPost.location || selectedPost.time) && (
              <div className="event-detail-meta">
                {selectedPost.location && (
                  <p><strong>Location:</strong> {selectedPost.location}</p>
                )}
                {selectedPost.time && (
                  <p><strong>Time:</strong> {selectedPost.time}</p>
                )}
              </div>
            )}
          </div>
        )}
      </Modal>
    </main>
  );
}

export default Home;