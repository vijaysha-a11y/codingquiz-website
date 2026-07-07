import { useState, useEffect } from "react";
import axios from "axios";

export default function Profile({ user }) {
  const [profile, setProfile] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    fullName: "",
    bio: "",
  });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        // ✅ FIX: user object se username nikalo
        const res = await axios.get(`http://localhost:8080/api/profile?username=${user?.username}`);
        setProfile(res.data);
        setFormData({
          username: res.data.username || "",
          email: res.data.email || "",
          fullName: res.data.fullName || "",
          bio: res.data.bio || "",
        });
      } catch (err) {
        console.error("Error fetching profile:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSaveProfile = async () => {
    try {
      const res = await axios.put(`http://localhost:8080/api/profile`, {
        // ✅ FIX: user object se username nikalo
        username: user?.username,
        ...formData,
      });

      setMessage({ type: "success", text: "Profile updated successfully!" });
      setProfile(res.data);
      setEditMode(false);
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      setMessage({ type: "error", text: "Error updating profile" });
    }
  };

  if (loading) {
    return (
      <div className="container">
        <p className="text-center">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="container wide-container">
      <h1>👤 User Profile</h1>

      {message && (
        <div className={message.type === "success" ? "success" : "error"}>
          {message.text}
        </div>
      )}

      {editMode ? (
        <>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              name="username"
              value={formData.username}
              disabled
            />
            <span className="text-muted">Username cannot be changed</span>
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="fullName">Full Name</label>
            <input
              id="fullName"
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="bio">Bio</label>
            <textarea
              id="bio"
              name="bio"
              value={formData.bio}
              onChange={handleInputChange}
              placeholder="Tell us about yourself..."
              rows="4"
            />
          </div>

          <div className="button-group">
            <button className="btn btn-success" onClick={handleSaveProfile}>
              Save Changes
            </button>
            <button className="btn btn-secondary" onClick={() => setEditMode(false)}>
              Cancel
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="profile-section">
            <div className="profile-item">
              <strong>Username:</strong>
              <span>{profile?.username}</span>
            </div>
            <div className="profile-item">
              <strong>Email:</strong>
              <span>{profile?.email || "Not set"}</span>
            </div>
            <div className="profile-item">
              <strong>Full Name:</strong>
              <span>{profile?.fullName || "Not set"}</span>
            </div>
            <div className="profile-item">
              <strong>Bio:</strong>
              <span>{profile?.bio || "No bio"}</span>
            </div>
          </div>

          <h2>📊 Statistics</h2>
          <div className="profile-section">
            <div className="profile-item">
              <strong>Quizzes Taken:</strong>
              <span>{profile?.quizzesTaken || 0}</span>
            </div>
            <div className="profile-item">
              <strong>Average Score:</strong>
              <span>{profile?.averageScore?.toFixed(1) || 0}%</span>
            </div>
            <div className="profile-item">
              <strong>Best Score:</strong>
              <span>{profile?.bestScore || 0}</span>
            </div>
            <div className="profile-item">
              <strong>Global Rank:</strong>
              <span>#{profile?.rank || "N/A"}</span>
            </div>
          </div>

          <button className="btn btn-warning" onClick={() => setEditMode(true)}>
            Edit Profile
          </button>
        </>
      )}
    </div>
  );
}