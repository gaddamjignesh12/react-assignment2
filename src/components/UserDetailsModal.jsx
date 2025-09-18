import React from "react";
import { Modal, Descriptions, Avatar } from "antd";

const UserDetailsModal = ({ visible, onClose, user }) => {
  if (!user) return null;

  const username = user.username || user.name.toLowerCase().replace(/\s/g, "") + user.id;
  const avatarUrl = `https://avatars.dicebear.com/v2/avataaars/${username}.svg?options[mood][]=happy`;

  return (
    <Modal
      title={<span style={{ color: "#1890ff" }}>👤 User Details</span>}
      open={visible}
      onCancel={onClose}
      footer={null}
    >
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <Avatar size={100} src={avatarUrl} />
      </div>

      <Descriptions bordered column={1} size="middle">
        <Descriptions.Item label="Name">{user.name}</Descriptions.Item>
        <Descriptions.Item label="Username">{user.username}</Descriptions.Item>
        <Descriptions.Item label="Email">{user.email}</Descriptions.Item>
        <Descriptions.Item label="Phone">{user.phone || "-"}</Descriptions.Item>
        <Descriptions.Item label="Website">{user.website || "-"}</Descriptions.Item>
        <Descriptions.Item label="Company">{user.company?.name || "-"}</Descriptions.Item>
        <Descriptions.Item label="Address">
          {user.address
            ? `${user.address.street}, ${user.address.suite}, ${user.address.city}, ${user.address.zipcode}`
            : "-"}
        </Descriptions.Item>
      </Descriptions>
    </Modal>
  );
};

export default UserDetailsModal;
