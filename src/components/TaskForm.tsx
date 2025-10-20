import React, { useEffect } from "react";
import { Modal, Form, Input } from "antd";
import type { Task } from "../types/task";

interface Props {
  open: boolean;
  onClose: () => void;
  onSave: (task: Task) => void;
  task: Task | null;
}

export default function TaskForm({ open, onClose, onSave, task }: Props) {
  const [form] = Form.useForm<Task>();

  useEffect(() => {
    if (task) form.setFieldsValue(task);
    else form.resetFields();
  }, [task]);

  const onFinish = (values: Task) => {
    const id = task?.id || Date.now().toString();
    onSave({ ...task, ...values, id });
  };

  return (
    <Modal
      open={open}
      title={task ? "Edit Task" : "New Task"}
      onCancel={onClose}
      onOk={() => form.submit()}
      okText="Save"
    >
      <Form form={form} layout="vertical" onFinish={onFinish}>
        <Form.Item name="name" label="Name" rules={[{ required: true }]}>
          <Input placeholder="Enter task name" />
        </Form.Item>
        <Form.Item name="owner" label="Owner">
          <Input placeholder="Enter owner name" />
        </Form.Item>
        <Form.Item name="command" label="Command" rules={[{ required: true }]}>
          <Input.TextArea placeholder="Command to run" rows={3} />
        </Form.Item>
      </Form>
    </Modal>
  );
}
