import "../src/nodes/nodeStyles.css";
import { NODE_CONFIG } from "./nodes/config";

export const DraggableNode = ({ type, label }) => {
  const nodeConfig = NODE_CONFIG.find((node) => node.type === type);

  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.target.style.cursor = "grabbing";
    event.dataTransfer.setData(
      "application/reactflow",
      JSON.stringify(appData)
    );
    event.dataTransfer.effectAllowed = "move";
  };

  const styles = nodeConfig?.styles || {};

  return (
    <div
      className="draggable-node"
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = "grab")}
      draggable
      style={{
        backgroundColor: styles.background,
        border: `1px solid ${styles.border}`,
        color: styles.header,
      }}
    >
      <span>{label}</span>
    </div>
  );
};
