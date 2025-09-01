import React from "react";
import { Flex, Space, Typography } from "antd";
import { PasswordForm } from "layout";
import "./index.scss";

export const Content = () => {
  return (
    <Flex vertical gap={48} align="center">
      <Space id="title-container" direction="vertical" align="center">
        <Typography.Title id="title" level={1}>
          Password Generator
        </Typography.Title>
        <Typography.Text id="subtitle" type="secondary">
          Create secure passwords that won't be cracked any time soon
        </Typography.Text>
      </Space>
      <PasswordForm />
    </Flex>
  );
};
