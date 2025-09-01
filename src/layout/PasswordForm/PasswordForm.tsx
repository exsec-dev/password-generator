import React, { useState } from "react";
import { Space, Input, Form, Button, message } from "antd";
import { CopyOutlined } from "@ant-design/icons";
import { Params } from "layout";
import { initialValues, generatePassword, type PasswordParams } from "./utils";
import "./index.scss";

export const PasswordForm = () => {
  const [messageApi, contextHolder] = message.useMessage();
  const [form] = Form.useForm<PasswordParams>();
  const [password, setPassword] = useState<string>(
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
      return navigator.clipboard.writeText(password);
    } else {
      let textArea = document.createElement("textarea");
      textArea.value = password;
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
      <Space>
        <Space.Compact>
          <Input
            id="password-input"
            name="password"
            size="large"
            readOnly
            value={password}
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
          disabled={!password}
          onClick={() => handleChange(form.getFieldsValue())}
        >
          Generate
        </Button>
      </Space>
      <Params form={form} handleChange={handleChange} />
    </Space>
  );
};
