import type { CapacitorConfig } from "@capacitor/cli";

const adminUrl = process.env.REBECCA_ADMIN_URL || "https://rebecca.catpad.shop/admin";
const adminHost = new URL(adminUrl).hostname;

const config: CapacitorConfig = {
  appId: "com.rebecca.seller",
  appName: "Rebecca Admin",
  webDir: "www",
  backgroundColor: "#f2f4ee",
  server: {
    // Keep the live admin website inside the app WebView so its HTTP-only
    // session cookie survives app restarts instead of opening an external browser.
    allowNavigation: [adminHost],
  },
  android: {
    allowMixedContent: false,
  },
};

export default config;
