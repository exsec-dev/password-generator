import React from "react";
import { ConfigProvider, Layout, Typography } from "antd";
import { GithubFilled } from "@ant-design/icons";
import { getTheme } from "components";
import { Content } from "layout";
import "./index.scss";

function App() {
  return (
    <ConfigProvider theme={getTheme()}>
      <Layout className="layout">
        <Layout.Content className="content">
          <Content />
        </Layout.Content>
        <Layout.Footer className="footer">
          <Typography.Paragraph
            type="secondary"
            editable={{
              editing: false,
              icon: (
                <GithubFilled
                  style={{ color: "var(--accent-color)", marginLeft: 1 }}
                />
              ),
              tooltip: "View on GitHub",
              onStart: () => {
                window.open(
                  "https://github.com/exsec-dev/password-generator",
                  "_blank",
                  "noopener,noreferrer",
                );
              },
            }}
            style={{ fontSize: 13, textAlign: "end" }}
          >
            Made by Exsec
          </Typography.Paragraph>
        </Layout.Footer>
      </Layout>
    </ConfigProvider>
  );
}

export default App;
