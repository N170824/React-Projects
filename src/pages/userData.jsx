import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getUserDetails } from "../service/apicalls";
import "../styles/UserData.css";
export const UserData = () => {
  const { id: pathUsername } = useParams();
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const user_details = await getUserDetails(pathUsername);
        setUser(user_details);
      } catch (error) {
        console.error("Failed to fetch user:", error);
      }
    };
    fetchUser();
  }, [pathUsername]);

  if (!user) return <p>Loading user details...</p>;

  return (
    <div className="user-container">
      <button className="back-button" onClick={() => navigate("/")}>
        ← Back to Home
      </button>

      <div className="user-card">
        <div className="user-header">
          <img
            src={user.avatar_url}
            alt={`${user.login}'s avatar`}
            className="avatar"
          />
          <div>
            <h1 className="username">{user.name || user.login}</h1>
            <p className="login">@{user.login}</p>
            {user.location && <p className="location">{user.location}</p>}
          </div>
        </div>

        <div className="user-info">
          {user.bio && <p><strong>Bio:</strong> {user.bio}</p>}
          {user.company && <p><strong>Company:</strong> {user.company}</p>}
          {user.blog && (
            <p>
              <strong>Blog:</strong>{" "}
              <a href={user.blog} target="_blank" rel="noreferrer">{user.blog}</a>
            </p>
          )}
          <p><strong>GitHub:</strong> <a href={user.html_url} target="_blank" rel="noreferrer">{user.html_url}</a></p>
          <p><strong>Followers:</strong> {user.followers} | <strong>Following:</strong> {user.following}</p>
          <p><strong>Public Repos:</strong> {user.public_repos} | <strong>Public Gists:</strong> {user.public_gists}</p>
          <p><strong>Created:</strong> {new Date(user.created_at).toLocaleDateString()}</p>
          <p><strong>Last Updated:</strong> {new Date(user.updated_at).toLocaleDateString()}</p>
        </div>
      </div>
    </div>
  );
};
