// The web app (Next.js 16) uses React 19, which npm hoists to the repo root. This Expo app is on
// SDK 52 / React Native 0.76, which needs React 18 (installed in apps/mobile/node_modules). Libraries
// hoisted to the root would otherwise pick up the root React 19 and the bundle would hold two Reacts,
// so every `react` / `react-dom` import is resolved from this app's folder.
const path = require("path");
const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);
const PINNED = ["react", "react-dom"];
const fromHere = path.join(__dirname, "package.json");

config.resolver.resolveRequest = (context, moduleName, platform) => {
  const pinned = PINNED.some((p) => moduleName === p || moduleName.startsWith(`${p}/`));
  return context.resolveRequest(pinned ? { ...context, originModulePath: fromHere } : context, moduleName, platform);
};

module.exports = config;
