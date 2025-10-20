import React, { useState } from "react";
import { Table, Button, Space, Input, message, Modal } from "antd";
import {
  PlayCircleOutlined,
  DeleteOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import type { Task } from "../types/task";
import TaskForm from "./TaskForm";
import TaskExecuteModal from "./TaskExecuteModal";
import TaskDetailsDrawer from "./TaskDetailsDrawer";

interface Props {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
}

export default function TaskList({ tasks, setTasks }: Props) {
  const [query, setQuery] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [showExec, setShowExec] = useState(false);
  const [selected, setSelected] = useState<Task | null>(null);

  const filtered = query
    ? tasks.filter((t) => t.name.toLowerCase().includes(query.toLowerCase()))
    : tasks;

  const onDelete = (id: string) => {
    Modal.confirm({
      title: "Delete Task?",
      onOk: () => {
        setTasks((prev) => prev.filter((t) => t.id !== id));
        message.success("Task deleted");
      },
    });
  };

  const onExecute = (task: Task) => {
    setSelected(task);
    setShowExec(true);
  };

  const columns = [
    { title: "Name", dataIndex: "name", key: "name" },
    { title: "Owner", dataIndex: "owner", key: "owner" },
    { title: "Command", dataIndex: "command", key: "command" },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: Task) => (
        <Space>
          <Button
            onClick={() => {
              setSelected(record);
              setShowForm(true);
            }}
          >
            Edit
          </Button>
          <Button
            icon={<PlayCircleOutlined />}
            onClick={() => onExecute(record)}
          >
            Run
          </Button>
          <Button
            danger
            icon={<DeleteOutlined />}
            onClick={() => onDelete(record.id)}
          />
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Space style={{ marginBottom: 16 }}>
        <Input.Search
          placeholder="Search by task name"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          allowClear
          style={{ width: 240 }}
        />
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => {
            setSelected(null);
            setShowForm(true);
          }}
        >
          New Task
        </Button>
      </Space>

      <Table
        rowKey="id"
        dataSource={filtered}
        columns={columns}
        pagination={false}
      />

      <TaskForm
        open={showForm}
        onClose={() => setShowForm(false)}
        onSave={(task) => {
          setTasks((prev) => {
            const exists = prev.find((t) => t.id === task.id);
            return exists
              ? prev.map((t) => (t.id === task.id ? task : t))
              : [...prev, task];
          });
          setShowForm(false);
        }}
        task={selected}
      />

      <TaskExecuteModal
        open={showExec}
        task={selected}
        onClose={() => setShowExec(false)}
        onSave={(updated) => {
          setTasks((prev) =>
            prev.map((t) => (t.id === updated.id ? updated : t))
          );
        }}
      />

      <TaskDetailsDrawer task={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
