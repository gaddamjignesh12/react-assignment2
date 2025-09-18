import React from "react";
import { Modal, Form, Input, Button } from "antd";

const UserModal = ({ visible, onClose, onAddUser }) => {
  const [form] = Form.useForm();

  const handleOk = () => {
    form
      .validateFields()
      .then((values) => {
        onAddUser(values);
        form.resetFields();
      })
      .catch((info) => {
        console.log("Validate Failed:", info);
      });
  };

  return (
    <Modal
      title={<span style={{ color: "#1890ff" }}>➕ Add New User</span>}
      open={visible}
      onCancel={onClose}
      footer={[
        <Button key="cancel" onClick={onClose}>
          Cancel
        </Button>,
        <Button key="submit" type="primary" onClick={handleOk}>
          Add User
        </Button>,
      ]}
    >
      <Form form={form} layout="vertical" name="userForm">
        <Form.Item
          name="name"
          label="Full Name"
          rules={[{ required: true, message: "Please enter full name" }]}
        >
          <Input placeholder="Enter name" />
        </Form.Item>

        <Form.Item
          name="email"
          label="Email"
          rules={[{ required: true, type: "email", message: "Please enter valid email" }]}
        >
          <Input placeholder="Enter email" />
        </Form.Item>

        <Form.Item name="username" label="Username">
          <Input placeholder="Optional: username" />
        </Form.Item>

        <Form.Item name="phone" label="Phone">
          <Input placeholder="Optional: phone number" />
        </Form.Item>

        <Form.Item name="website" label="Website">
          <Input placeholder="Optional: website" />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default UserModal;
