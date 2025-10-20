import React, { useState } from "react";
import { Layout, Typography, theme, Card } from "antd";
import TaskList from "./components/TaskList";
import type { Task } from "./types/task";
import { mockTasks } from "./mock/mockData";

const { Header, Content, Footer } = Layout;
const { Title, Text } = Typography;

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const { token } = theme.useToken();

  return (
    <Layout style={{ minHeight: "100vh", background: token.colorBgLayout }}>
      {/* HEADER */}
      <Header
        style={{
          background: "#001529",
          padding: "0 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Title level={3} style={{ color: "#fff", margin: 0 }}>
          Task Manager
        </Title>
      </Header>

      {/* MAIN CONTENT */}
      <Content
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          padding: "48px 16px",
        }}
      >
        <Card
          style={{
            width: "100%",
            maxWidth: 900,
            borderRadius: 12,
            boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
            background: token.colorBgContainer,
          }}
          bodyStyle={{ padding: "32px 40px" }}
        >
          <Title
            level={3}
            style={{
              marginBottom: 24,
              textAlign: "center",
              color: token.colorTextHeading,
            }}
          >
            Task Dashboard
          </Title>

          <TaskList tasks={tasks} setTasks={setTasks} />
        </Card>
      </Content>

      {/* FOOTER */}
      <Footer
        style={{
          textAlign: "center",
          color: token.colorTextTertiary,
          fontSize: 14,
          background: "transparent",
          padding: "20px 0",
        }}
      >
        © {new Date().getFullYear()} Task UI Demo — React 19 + TypeScript + Ant
        Design
      </Footer>
    </Layout>
  );
}
