import React, { useEffect, useState } from "react";
import axios from "axios";
import { Button, Spin, Modal } from "antd";
import UserCard from "./components/UserCard";
import UserModal from "./components/UserModal";
import UserDetailsModal from "./components/UserDetailsModal";
import "./App.css";

const App = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [editingUser, setEditingUser] = useState(null);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        setUsers(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleAddUser = (newUser) => {
    if (editingUser) {
      // Edit existing user
      setUsers(
        users.map((u) => (u.id === editingUser.id ? { ...u, ...newUser } : u))
      );
      setEditingUser(null);
    } else {
      // Add new user
      const id = users.length + 1;
      const username =
        newUser.username || newUser.name.toLowerCase().replace(/\s/g, "") + id;

      setUsers([
        ...users,
        {
          ...newUser,
          id,
          username,
          address:
            newUser.address || { street: "-", suite: "-", city: "-", zipcode: "-" },
          company: newUser.company || { name: "-" },
        },
      ]);
    }
    setIsModalVisible(false);
  };

  const handleCardClick = (user) => setSelectedUser(user);

  const handleDeleteUser = (id) => {
  Modal.confirm({
    title: "Are you sure you want to delete this user?",
    okText: "Yes",
    cancelText: "No",
    onOk: () => setUsers(users.filter((u) => u.id !== id)),
  });
};

  const handleEditUser = (user) => {
    setEditingUser(user);
    setIsModalVisible(true);
  };

  return (
    <div>
      <div className="header">User Profiles</div>

      <div className="add-user-btn">
        <Button type="primary" onClick={() => setIsModalVisible(true)}>
          + {editingUser ? "Edit User" : "Add User"}
        </Button>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
          <Spin size="large" />
        </div>
      ) : (
        <div className="user-grid">
          {users.map((user) => (
            <UserCard
              key={user.id}
              user={user}
              onClick={() => handleCardClick(user)}
              onDelete={() => handleDeleteUser(user.id)}
              onEdit={() => handleEditUser(user)}
            />
          ))}
        </div>
      )}

      <UserModal
        visible={isModalVisible}
        onClose={() => {
          setIsModalVisible(false);
          setEditingUser(null);
        }}
        onAddUser={handleAddUser}
        editingUser={editingUser}
      />

      <UserDetailsModal
        visible={!!selectedUser}
        onClose={() => setSelectedUser(null)}
        user={selectedUser}
      />
    </div>
  );
};

export default App;
