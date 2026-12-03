import { registerRootComponent } from "expo";
import { Platform } from "react-native";

import App from "./App";

if (Platform.OS === "web") {
  const fontLink = document.createElement("link");
  fontLink.rel = "stylesheet";
  fontLink.href =
    "https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&display=swap";
  document.head.appendChild(fontLink);

  const style = document.createElement("style");
  style.textContent = `
    html, body, #root {
      height: 100%;
      width: 100%;
      margin: 0;
      padding: 0;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      flex: 1;
      background: #EEF2F6;
      font-family: Cairo, 'Segoe UI', Tahoma, sans-serif;
      -webkit-font-smoothing: antialiased;
      text-rendering: optimizeLegibility;
      color: #0F172A;
    }
    #root > div {
      display: flex;
      flex-direction: column;
      flex: 1;
      height: 100%;
      min-height: 0;
    }
    * { box-sizing: border-box; }
    input, textarea, button { font-family: inherit; }
    ::selection { background: #FFE4E6; color: #0F172A; }
    @keyframes nabdaIn {
      from { opacity: 0; transform: translateY(16px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes nabdaFloat {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-6px); }
    }
    .nabda-in { animation: nabdaIn 0.55s cubic-bezier(.22,1,.36,1) both; }
    .nabda-in-2 { animation: nabdaIn 0.7s cubic-bezier(.22,1,.36,1) 0.08s both; }
    .nabda-float { animation: nabdaFloat 5s ease-in-out infinite; }
    @media (max-width: 640px) {
      .nabda-desktop-only { display: none !important; }
    }
  `;
  document.head.appendChild(style);
}

registerRootComponent(App);
