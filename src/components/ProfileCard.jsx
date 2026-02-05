import React from "react";
import "./ProfileCard.css";

const ProfileCard = ({ user }) => {
  return (
    <div className="card">
      <div className="card-header">
        <img
          className="profile-image"
          src={user.imageUrl}
          alt={user.name}
        />
        <div className="status">
          <span className="status-online"></span> Online
        </div>
      </div>
      <div className="card-body">
        <h2 className="name">{user.name}</h2>
        <p className="role">{user.role}</p>
        <p className="bio">{user.bio}</p>
        <div className="location">
          <span>🧑‍💻 {user.location.department}</span>
          <span>📍 {user.location.city}</span>
        </div>
        <div className="skills">
          {user.skills.map((skill, index) => (
            <span key={index} className={`skill ${skill.toLowerCase()}`}>
              {skill}
            </span>
          ))}
        </div>
        <div className="stats">
          <div className="stat">
            <strong>Projects</strong>
            <p>{user.stats.projects}</p>
          </div>
          <div className="stat">
            <strong>Tasks</strong>
            <p>{user.stats.tasks}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
