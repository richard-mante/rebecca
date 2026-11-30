import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.rebecca.seller",
  appName: "Rebecca Admin",
  webDir: "www",
  backgroundColor: "#f2f4ee",
  android: {
    allowMixedContent: false,
  },
};

export default config;
