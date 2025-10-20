import React, { useState } from "react";
import { Modal, Button, Typography } from "antd";
import dayjs from "dayjs";
import type { Task } from "../types/task";

const { Paragraph, Text } = Typography;

interface Props {
  open: boolean;
  onClose: () => void;
  onSave: (task: Task) => void;
  task: Task | null;
}

export default function TaskExecuteModal({
  open,
  onClose,
  onSave,
  task,
}: Props) {
  const [running, setRunning] = useState(false);
  const [output, setOutput] = useState("");

  const run = () => {
    if (!task) return;
    setRunning(true);
    setOutput("Running...\n");

    setTimeout(() => {
      const simulatedOutput = `Command '${task.command}' executed successfully.\nResult: OK ✅`;
      const newExec = {
        startTime: new Date().toISOString(),
        endTime: new Date().toISOString(),
        output: simulatedOutput,
      };
      const updated = {
        ...task,
        taskExecutions: [...(task.taskExecutions || []), newExec],
      };
      setOutput(simulatedOutput);
      onSave(updated);
      setRunning(false);
    }, 1500);
  };

  return (
    <Modal open={open} onCancel={onClose} footer={null} title="Execute Task">
      {task ? (
        <>
          <Text strong>Name:</Text> {task.name}
          <br />
          <Text strong>Command:</Text> <code>{task.command}</code>
          <br />
          <br />
          <Button type="primary" loading={running} onClick={run}>
            Run Command
          </Button>
          <Paragraph style={{ marginTop: 16 }}>
            <pre style={{ background: "#f5f5f5", padding: 8 }}>{output}</pre>
          </Paragraph>
        </>
      ) : (
        <p>No task selected</p>
      )}
    </Modal>
  );
}
