import React from "react";
import { Form, Switch, Row, Col, type FormInstance } from "antd";
import { initialValues, type PasswordParams } from "layout";
import { InputWithSlider } from "components";
import "./index.scss";

export const Params = ({
  form,
  handleChange,
}: {
  form: FormInstance<PasswordParams>;
  handleChange: (values: PasswordParams) => void;
}) => {
  return (
    <Form
      className="form"
      form={form}
      name="params"
      layout="horizontal"
      onValuesChange={(_, values) => handleChange(values)}
      initialValues={initialValues}
      labelCol={{ flex: "100px" }}
      wrapperCol={{ flex: 1 }}
    >
      <Form.Item
        name="length"
        label="Password Length"
        layout="vertical"
        labelCol={{ flex: "none" }}
      >
        <InputWithSlider />
      </Form.Item>
      <Row className="params-grid" justify="space-between">
        <Col flex="auto">
          <Form.Item
            name="uppercase"
            label="Uppercase"
            tooltip="Include capital letters (A-Z)"
            style={{ flexWrap: "nowrap" }}
          >
            <Switch style={{ marginLeft: 6 }} />
          </Form.Item>
          <Form.Item
            name="lowercase"
            label="Lowercase"
            tooltip="Include small letters (a-z)"
            style={{ flexWrap: "nowrap" }}
          >
            <Switch style={{ marginLeft: 6 }} />
          </Form.Item>
        </Col>
        <Col flex="auto">
          <Form.Item
            name="numbers"
            label="Numbers"
            tooltip="Include digits (0-9)"
            style={{ flexWrap: "nowrap" }}
          >
            <Switch style={{ marginLeft: 6 }} />
          </Form.Item>
          <Form.Item
            name="symbols"
            label="Symbols"
            tooltip="Include special characters (!@#$%…)"
            style={{ flexWrap: "nowrap" }}
          >
            <Switch style={{ marginLeft: 6 }} />
          </Form.Item>
        </Col>
      </Row>
    </Form>
  );
};
