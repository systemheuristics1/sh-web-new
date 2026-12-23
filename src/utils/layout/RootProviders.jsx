"use client";

// Site-wide client pieces for app/layout.jsx: toasts and the saved colours
// from the navbar "Style" panel.

import { useEffect } from "react";
import { Toaster } from "react-hot-toast";
import { applySavedStyle } from "../global/siteStyle";
// import IdleSplashCursor from "../../components/ui/idle-splash-cursor/IdleSplashCursor";
// import Reb2bTracker from "../../components/analytics/Reb2bTracker";

// Saved colours are put on <html> before first paint by SAVED_STYLE_SCRIPT;
// this rebuilds the values made from them (heading underline, cursor).
const SavedStyle = () => {
  useEffect(() => {
    applySavedStyle();
  }, []);
  return null;
};

const RootProviders = ({ children }) => {
  return (
    <>
      {/* <Reb2bTracker /> */}
      <SavedStyle />
      <Toaster position="top-center" />
      {/* Splash-cursor animation: turned off for now */}
      {/* <IdleSplashCursor /> */}
      {children}
    </>
  );
};

export default RootProviders;
