export const NODE_CONFIG = [
  {
    type: "customInput",
    label: "Input",
    header: "Input Node",
    handles: { source: true, target: false },
    styles: {
      background: "#e6f7e6",
      border: "#4caf50",
      header: "#2e7d32",
    },
  },
  {
    type: "llm",
    label: "LLM",
    header: "LLM Node",
    handles: { source: true, target: true },
    styles: {
      background: "#e6f0ff",
      border: "#3f51b5",
      header: "#1a237e",
    },
  },
  {
    type: "customOutput",
    label: "Output",
    header: "Output Node",
    handles: { source: false, target: true },
    styles: {
      background: "#ffe6e6",
      border: "#f44336",
      header: "#b71c1c",
    },
  },
  {
    type: "text",
    label: "Text",
    header: "Text Node",
    handles: { source: true, target: true },
    styles: {
      background: "#fff9e6",
      border: "#ff9800",
      header: "#e65100",
    },
  },{
    type: "demoNode1",
    label: "demoNode1",
    header: "Demo 1 Node",
    handles: { source: true, target: true },
    styles: {
      background: "#e6fffbff",
      border: "#00ffddff",
      header: "#00e6b4ff",
    },
  },
  {
    type: "demoNode2",
    label: "demoNode2",
    header: "Demo 2 Node",
    handles: { source: true, target: true },
    styles: {
      background: "#e6eaffff",
      border: "#0026ffff",
      header: "#0051e6ff",
    },
  },
  {
    type: "demoNode3",
    label: "demoNode3",
    header: "Demo 3 Node",
    handles: { source: true, target: true },
    styles: {
      background: "#fdffe6ff",
      border: "#ffe600ff",
      header: "#e6a900ff",
    },
  },
  {
    type: "demoNode4",
    label: "demoNode4",
    header: "Demo 4 Node",
    handles: { source: false, target: true },
    styles: {
      background: "#ffe6fdff",
      border: "#ff00ffff",
      header: "#c000e6ff",
    },
  },
  {
    type: "demoNode5",
    label: "demoNode5",
    header: "Demo 5 Node",
    handles: { source: true, target: false },
    styles: {
      background: "#ffe6f2ff",
      border: "#ff0080ff",
      header: "#e6008eff",
    },
  },
];
