import type { CapacitorConfig } from "@capacitor/cli";

const adminUrl = process.env.REBECCA_ADMIN_URL;
const adminHost = adminUrl ? new URL(adminUrl).hostname : undefined;

const config: CapacitorConfig = {
  appId: "com.rebecca.seller",
  appName: "Rebecca Admin",
  webDir: "www",
  backgroundColor: "#f2f4ee",
  server: {
    // Keep the live admin website inside the app WebView so its HTTP-only
    // session cookie survives app restarts instead of opening an external browser.
    allowNavigation: adminHost ? [adminHost] : [],
  },
  android: {
    allowMixedContent: false,
  },
};

export default config;
