"use client";

import { ResponsiveSankey } from "@nivo/sankey";

const data = {
  nodes: [
    { id: "Paid Ads", nodeColor: "#A8B5C9" },
    { id: "Organic Search", nodeColor: "#B8C9B0" },
    { id: "Referrals", nodeColor: "#A8C9C0" },
    { id: "Affiliate Partners", nodeColor: "#D6C4D6" },
    { id: "Branch Walk-ins", nodeColor: "#D6CBB8" },
    
    { id: "Total Applications", nodeColor: "#9BC9A8" },
    { id: "Approved", nodeColor: "#A8C9A0" },
    { id: "Abandoned", nodeColor: "#E0B8A8" },
    { id: "Rejected (KYC/Credit)", nodeColor: "#E8B4B8" },
    
    { id: "Funded Accounts", nodeColor: "#7FA98E" },
    { id: "Unfunded Accounts", nodeColor: "#E0A8B0" },
  ],
  links: [
    { source: "Paid Ads", target: "Total Applications", value: 900 },
    { source: "Organic Search", target: "Total Applications", value: 800 },
    { source: "Referrals", target: "Total Applications", value: 300 },
    { source: "Affiliate Partners", target: "Total Applications", value: 300 },
    { source: "Branch Walk-ins", target: "Total Applications", value: 200 },

    { source: "Total Applications", target: "Approved", value: 1500 },
    { source: "Total Applications", target: "Abandoned", value: 700 },
    { source: "Total Applications", target: "Rejected (KYC/Credit)", value: 300 },

    { source: "Approved", target: "Funded Accounts", value: 1245 }, // Matches the +1,245 metric
    { source: "Approved", target: "Unfunded Accounts", value: 255 },
  ],
};

export default function ApplicationFlowChart() {
  return (
    <ResponsiveSankey
      data={data}
      margin={{ top: 40, right: 160, bottom: 40, left: 160 }}
      align="justify"
      colors={{ datum: "nodeColor" }}
      nodeOpacity={0.9}
      nodeHoverOpacity={0.9}
      nodeHoverOthersOpacity={0.9}
      nodeThickness={14}
      nodeSpacing={40}
      nodeBorderWidth={0}
      nodeBorderColor="transparent"
      nodeBorderRadius={3}
      linkOpacity={0.35}
      linkHoverOpacity={0.35}
      linkHoverOthersOpacity={0.35}
      linkBlendMode="normal"
      linkContract={0}
      enableLinkGradient={false}
      isInteractive={true}
      animate={true}
      labelPosition="outside"
      labelOrientation="horizontal"
      labelPadding={16}
      labelTextColor="#6B6B6B"
      theme={{
        text: {
          fontSize: 14,
          fontFamily: "var(--font-heading)",
          fontWeight: 500,
        },
        tooltip: {
          container: {
            background: "#FAFAF7",
            color: "#6B6B6B",
            border: "none",
            borderRadius: 8,
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
            fontFamily: "var(--font-body)",
            fontSize: "14px",
            fontWeight: 500,
          },
        },
      }}
    />
  );
}