import { Handle, Position } from "reactflow";
import { useState, useEffect, useRef } from "react";
import { NODE_CONFIG } from "./config";
import "./nodeStyles.css";

export const BaseNode = ({ id, data }) => {
  const { nodeType } = data;
  const config = NODE_CONFIG.find((n) => n.type === nodeType);

  const { background, border, header } = config?.styles || {};
  const [text, setText] = useState(data.text || "");
  const [variables, setVariables] = useState([]);
  const textareaRef = useRef(null);

  // auto-resize textarea
  useEffect(() => {
    if (nodeType !== "text") return;
    const el = textareaRef.current;
    if (el) {
      el.style.height = "auto";
      el.style.height = el.scrollHeight + "px";
      el.style.width = "200px";
    }
  }, [text, nodeType]);

  // extract {{varName}} references
  useEffect(() => {
    if (nodeType !== "text") return;
    const regex = /\{\{\s*([a-zA-Z_$][\w$]*)\s*\}\}/g;
    const matches = [];
    let match;
    while ((match = regex.exec(text)) !== null) {
      matches.push(match[1]);
    }
    setVariables([...new Set(matches)]);
  }, [text, nodeType]);

  if (!config) {
    return <div className="node-container">Unknown Node: {id}</div>;
  }

  // ---- TEXT NODE ----
  if (nodeType === "text") {
    return (
      <div
        className={`node-container node-${nodeType}`}
        style={{
          backgroundColor: background,
          borderColor: border,
        }}
      >
        <div className="node-header" style={{ color: header }}>
          {config.header}
        </div>
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type here... (use {{varName}})"
          className="text-node-input"
        />
        <div className="node-id">ID: {id}</div>

        {variables.map((v, i) => (
          <Handle
            key={v}
            type="target"
            position={Position.Left}
            id={`${id}-${v}`}
            style={{ top: 70 + i * 25, left: -8 }}
          />
        ))}
        <Handle type="source" position={Position.Right} id={`${id}-out`} />
      </div>
    );
  }

  // ---- OTHER NODE TYPES ----
  return (
    <div
      className="node-container"
      style={{
        backgroundColor: background,
        borderColor: border,
      }}
    >
      <div className="node-header" style={{ color: header }}>
        {config.header}
      </div>
      <div className="node-id">ID: {id}</div>

      {config.handles?.target && (
        <Handle type="target" position={Position.Left} />
      )}
      {config.handles?.source && (
        <Handle type="source" position={Position.Right} />
      )}
    </div>
  );
};
