import React from "react";
import ReactFlow, { Background } from "reactflow";
import "reactflow/dist/style.css";

export default function FlowChart() {
  const nodes = [
    // Row 1
    {
      id: "1",
      position: { x: 0, y: 0 },
      data: { label: "Mobile / Web" },
      style: nodeStyle,
    },
    {
      id: "2",
      position: { x: 200, y: 0 },
      data: { label: "Login/Register" },
      style: nodeStyle,
    },
    {
      id: "3",
      position: { x: 420, y: 0 },
      data: { label: "Submit Complaint" },
      style: nodeStyle,
    },
    {
      id: "4",
      position: { x: 660, y: 0 },
      data: { label: "Evidence" },
      style: nodeStyle,
    },

    // Row 2
    {
      id: "5",
      position: { x: 80, y: 120 },
      data: { label: "Verification" },
      style: nodeStyle,
    },
    {
      id: "6",
      position: { x: 300, y: 120 },
      data: { label: "Case Assignment" },
      style: nodeStyle,
    },
    {
      id: "7",
      position: { x: 520, y: 120 },
      data: { label: "Notifications" },
      style: nodeStyle,
    },
    {
      id: "8",
      position: { x: 740, y: 120 },
      data: { label: "Track Status" },
      style: nodeStyle,
    },

    // Row 3
    {
      id: "9",
      position: { x: 220, y: 240 },
      data: { label: "Communication" },
      style: nodeStyle,
    },
    {
      id: "10",
      position: { x: 480, y: 240 },
      data: { label: "Resolution / Escalation" },
      style: nodeStyle,
    },
    {
      id: "11",
      position: { x: 760, y: 240 },
      data: { label: "Feedback & Closure" },
      style: nodeStyle,
    },
  ];

  const edges = [
    // Row 1
    { id: "e1-2", source: "1", target: "2", type: "step", style: edgeStyle },
    { id: "e2-3", source: "2", target: "3", type: "step", style: edgeStyle },
    { id: "e3-4", source: "3", target: "4", type: "step", style: edgeStyle },

    // Row 2
    { id: "e5-6", source: "5", target: "6", type: "step", style: edgeStyle },
    { id: "e6-7", source: "6", target: "7", type: "step", style: edgeStyle },
    { id: "e7-8", source: "7", target: "8", type: "step", style: edgeStyle },

    // Row 3
    { id: "e9-10", source: "9", target: "10", type: "step", style: edgeStyle },
    {
      id: "e10-11",
      source: "10",
      target: "11",
      type: "step",
      style: edgeStyle,
    },
  ];

  return (
    <div className="w-full h-screen bg-white">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        fitView
        panOnScroll={false}
        zoomOnScroll={false}
        zoomOnPinch={false}
        zoomOnDoubleClick={false}
        panOnDrag={false}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={false}
      >
        <Background gap={16} color="#f3f4f6" />
      </ReactFlow>
    </div>
  );
}

// ✅ Tailwind-like Node Styles
const nodeStyle = {
  border: "2px solid #16a34a",
  borderRadius: 9999,
  padding: 10,
  background: "white",
  color: "#166534",
  fontWeight: 500,
  boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
};

// ✅ Edge Styles (smooth green line)
const edgeStyle = {
  stroke: "#16a34a",
  strokeWidth: 2,
};
