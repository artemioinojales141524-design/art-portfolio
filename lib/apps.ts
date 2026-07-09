export interface WebApp {
  name: string;
  href: string;
  tagline: string;
  body: string;
  tryThis: string;
  stack: string[];
}

/** Standalone web apps hosted under public/apps/ — each opens in a new tab. */
export const webApps: WebApp[] = [
  {
    name: "Poultry POS & Inventory",
    href: "/apps/poultry-pos",
    tagline:
      "A complete point-of-sale and inventory system for an agri-supply store — running entirely in your browser.",
    body: "Overview dashboard with sales and net-income trends, a cashier POS screen with change computation, product inventory with low-stock alerts, restock history, and sales reports. The production version is licensed software with key-based activation; this demo signs you straight into a sample store pre-loaded with two months of sales.",
    tryThis: "Ring up a sale in the POS tab, then watch the Overview stats and charts update.",
    stack: ["Vanilla JavaScript", "HTML/CSS", "localStorage"],
  },
  {
    name: "MidasBoard — Auto Dashboard Generator",
    href: "/apps/midasboard",
    tagline: "Drop in any Excel or CSV file and get an instant, polished dashboard.",
    body: "MidasBoard auto-detects your columns, picks sensible KPIs, and renders charts on the fly — no configuration. Everything is processed client-side, so your file never leaves your browser.",
    tryThis: "Drag in any spreadsheet — a sales or expenses export works great.",
    stack: ["JavaScript", "Chart.js", "SheetJS"],
  },
  {
    name: "Automation OS",
    href: "/apps/automation-os",
    tagline: "My portfolio, reimagined as a desktop operating system.",
    body: "Draggable, resizable windows, a taskbar, a start-style sidebar, and mini-apps — including MidasBoard embedded as one of the apps. The entire OS is a single hand-written HTML file. Best experienced on a desktop screen.",
    tryThis: "Open a few windows, drag them around, and snap them like a real desktop.",
    stack: ["Single-file HTML/CSS/JS"],
  },
];
