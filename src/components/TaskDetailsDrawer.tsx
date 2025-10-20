import React from "react";
import { Drawer, List, Typography } from "antd";
import type { Task } from "../types/task";
import dayjs from "dayjs";

interface Props {
  task: Task | null;
  onClose: () => void;
}

export default function TaskDetailsDrawer({ task, onClose }: Props) {
  if (!task) return null;
  return (
    <Drawer open={!!task} onClose={onClose} title="Task Details" width={480}>
      <Typography.Title level={4}>{task.name}</Typography.Title>
      <p>
        <strong>Owner:</strong> {task.owner}
      </p>
      <p>
        <strong>Command:</strong> {task.command}
      </p>

      <Typography.Title level={5}>Executions</Typography.Title>
      <List
        dataSource={task.taskExecutions?.slice().reverse() || []}
        renderItem={(exec, i) => (
          <List.Item key={i}>
            <div>
              <div>
                🕒 {dayjs(exec.startTime).format("YYYY-MM-DD HH:mm:ss")} →{" "}
                {dayjs(exec.endTime).format("HH:mm:ss")}
              </div>
              <pre
                style={{
                  background: "#fafafa",
                  padding: 8,
                  marginTop: 8,
                  maxHeight: 120,
                  overflow: "auto",
                }}
              >
                {exec.output}
              </pre>
            </div>
          </List.Item>
        )}
      />
    </Drawer>
  );
}
