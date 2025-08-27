import { useStore } from "./store";

export const SubmitButton = () => {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);

  const handleSubmit = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/pipelines/parse", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!response.ok) {
        throw new Error("Failed to fetch");
      }

      const result = await response.json();
      alert(
        `Pipeline Info:\n\n` +
        `Number of Nodes: ${result.num_nodes}\n` +
        `Number of Edges: ${result.num_edges}\n` +
        `Is DAG: ${result.is_dag ? "Yes" : "No"}`
      );
    } catch (error) {
      alert("Error: " + error.message);
    }
  };

  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center"}}>
      <button
        type="button"
        onClick={handleSubmit}
        style={{
          backgroundColor: "#4F6D7A",
          color: "white",
          padding: "10px 20px",
          border: "none",
          borderRadius: "8px",
          fontSize: "16px",
          fontWeight: "bold",
          cursor: "pointer",
          transition: "all 0.3s ease",
          boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
        }}
        onMouseEnter={(e) =>
          (e.target.style.backgroundColor = "#3B5560")
        }
        onMouseLeave={(e) =>
          (e.target.style.backgroundColor = "#4F6D7A") 
        }
        >
        Submit
      </button>

    </div>
  );
};
