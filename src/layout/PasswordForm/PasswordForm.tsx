import React, { useState } from "react";
import { Space, Input, Form, Button, Tooltip, message, theme } from "antd";
import { CopyOutlined, InfoCircleOutlined } from "@ant-design/icons";
import { Params } from "layout";
import { initialValues, generatePassword } from "./utils";
import type { PasswordParams, PasswordState } from "./utils";
import "./index.scss";

const { useToken } = theme;

export const PasswordForm = () => {
  const {
    token: { colorError },
  } = useToken();
  const [messageApi, contextHolder] = message.useMessage();
  const [form] = Form.useForm<PasswordParams>();

  const [password, setPassword] = useState<PasswordState>(
    generatePassword(initialValues),
  );

  const handleCopy = (isSuccess: boolean) => {
    messageApi.open({
      type: isSuccess ? "success" : "error",
      content: isSuccess ? "Copied to clipboard" : "Failed to copy",
      duration: 1,
    });
  };

  const copyToClipboard = () => {
    if (navigator.clipboard && window.isSecureContext) {
      handleCopy(true);
      return navigator.clipboard.writeText(password.value);
    } else {
      let textArea = document.createElement("textarea");
      textArea.value = password.value;
      textArea.style.position = "fixed";
      textArea.style.opacity = "0";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      try {
        document.execCommand("copy");
        handleCopy(true);
      } catch (err) {
        handleCopy(false);
        console.error("Failed to copy: ", err);
      }
      document.body.removeChild(textArea);
    }
  };

  const handleChange = (params: PasswordParams) => {
    const newPassword = generatePassword(params);
    setPassword(newPassword);
  };

  return (
    <Space direction="vertical" align="center" size={32}>
      <Space align="start">
        <Space.Compact>
          <Input
            id="password-input"
            name="password"
            size="large"
            status={!password.isStrong ? "error" : undefined}
            readOnly
            value={password.value}
            suffix={
              !password.isStrong && (
                <Tooltip
                  title={
                    password.value.length
                      ? "Weak password. Increase the length or add more character classes."
                      : "Select at least one character type to generate a password."
                  }
                >
                  <InfoCircleOutlined style={{ color: colorError }} />
                </Tooltip>
              )
            }
            style={{ height: 40 }}
          />
          <Button
            id="copy-button"
            size="large"
            icon={<CopyOutlined />}
            onClick={copyToClipboard}
          />
        </Space.Compact>
        {contextHolder}
        <Button
          type="primary"
          size="large"
          iconPosition="end"
          disabled={!password.value}
          onClick={() => handleChange(form.getFieldsValue())}
        >
          Generate
        </Button>
      </Space>
      <Params form={form} handleChange={handleChange} />
    </Space>
  );
};
