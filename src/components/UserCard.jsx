import React, { useState } from "react";
import { Card, Avatar } from "antd";
import { HeartOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import "./UserCard.css"; // Make sure this file exists

const UserCard = ({ user, onClick, onEdit, onDelete }) => {
  const [liked, setLiked] = useState(false);

  // Fallback username for avatar URL
  const username = user.username
    ? user.username
    : user.name.toLowerCase().replace(/\s/g, "") + user.id;

  const avatarUrl = `https://avatars.dicebear.com/v2/avataaars/${username}.svg?options[mood][]=happy`;

  const handleLike = (e) => {
    e.stopPropagation(); // Prevent card click
    setLiked((prev) => !prev);
  };

  const handleEdit = (e) => {
    e.stopPropagation();
    onEdit(user);
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    onDelete(user.id);
  };

  return (
    <Card hoverable style={{ cursor: "pointer", borderRadius: "12px" }}>
      <div onClick={onClick}>
        <Avatar
          size={80}
          src={avatarUrl}
          style={{ marginBottom: "15px" }}
        />
        <h3>{user.name}</h3>
        <p>{user.email}</p>
        <p>{user.phone}</p>
        <p>{user.website}</p>
      </div>

      <div className="card-actions">
        <HeartOutlined
          onClick={handleLike}
          className={`heart-icon ${liked ? "liked" : ""}`}
        />
        <EditOutlined onClick={handleEdit} />
        <DeleteOutlined onClick={handleDelete} />
      </div>
    </Card>
  );
};

export default UserCard;
