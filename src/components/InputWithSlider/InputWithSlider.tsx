import React from "react";
import { Row, Col, Slider, InputNumber } from "antd";

const MIN_LENGTH = 8;
const MAX_LENGTH = 32;

export const InputWithSlider = ({
  value,
  onChange,
}: {
  value?: number;
  onChange?: (value: number | null) => void;
}) => {
  return (
    <Row style={{ width: "100%", gap: 24 }}>
      <Col flex="auto">
        <Slider
          min={MIN_LENGTH}
          max={MAX_LENGTH}
          onChange={onChange}
          value={typeof value === "number" ? value : 0}
          style={{ margin: "10px 0" }}
        />
      </Col>
      <Col>
        <InputNumber
          min={MIN_LENGTH}
          max={MAX_LENGTH}
          value={value}
          onChange={(value) =>
            value && value >= 8 ? onChange?.(value) : undefined
          }
          style={{ width: 72 }}
        />
      </Col>
    </Row>
  );
};
