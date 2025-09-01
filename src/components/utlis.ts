import { GetProps, ConfigProvider } from "antd";

type ConfigProviderProps = GetProps<typeof ConfigProvider>;
export const getTheme = (): ConfigProviderProps["theme"] => {
  return {
    token: {
      colorPrimary: "var(--primary-color)",
      fontSize: 14,
      fontFamily: '"DM Sans", sans-serif',
      colorText: "var(--primary-color)",
    },
    components: {
      Layout: {
        bodyBg: "var(--bg-color)",
        headerBg: "none",
        footerBg: "none",
      },
      Button: {
        colorPrimary: "var(--accent-color)",
        colorPrimaryHover: "var(--accent-hover-color)",
        colorPrimaryActive: "var(--accent-active-color)",
        defaultHoverBorderColor: "var(--accent-color)",
        primaryShadow: "none",
      },
      InputNumber: {
        activeShadow: "none",
        activeBorderColor: "var(--accent-color)",
        hoverBorderColor: "var(--accent-color)",
      },
      Input: {
        activeShadow: "inset 0 0 0 2px var(--accent-color)",
        activeBorderColor: "var(--accent-color)",
        hoverBorderColor: "var(--accent-color)",
      },
      Slider: {
        colorPrimary: "var(--accent-color)",
        trackBg: "var(--accent-color)",
        trackHoverBg: "var(--accent-color)",
        handleColor: "var(--accent-color)",
      },
      Switch: {
        colorPrimary: "var(--accent-color)",
        colorPrimaryHover: "var(--accent-color)",
      },
    },
  };
};
