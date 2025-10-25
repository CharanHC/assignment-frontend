import React, { useState } from "react";
import { HelpCircle } from "lucide-react";

const Tabs = () => {
  const [activeTab, setActiveTab] = useState("about");

  const tabs = [
    {
      id: "about",
      label: "About Me",
      // Content made slightly longer to ensure the scrollbar is visible
      content:
        "Hello! I'm Dave, your sales rep from Salesforce. I’ve been working at this awesome company for 3 years now. I was born and raised in Albany, NY, and now live in Santa Carla with my wife Tiffany and twin daughters. They’re just starting school, so my mornings are usually busy between 9–10 AM. This is a longer paragraph to demonstrate the functional scrollbar as seen in the Figma design. We need extra text here to force the container to overflow vertically and display the custom scrollbar you requested.",
    },
    {
      id: "experience",
      label: "Experiences",
      content:
        "Over the past few years, I’ve helped businesses grow through personalized customer solutions. I specialize in client engagement, relationship building, and strategic sales planning.",
    },
    {
      id: "recommended",
      label: "Recommended",
      content:
        "I highly recommend using CRM tools like Salesforce to streamline workflow, strengthen customer relationships, and boost sales performance.",
    },
  ];

  return (
    // Added border to match Gallery widget
    <div className="bg-[#252A30] rounded-2xl p-8 shadow-xl transition-transform duration-300 hover:scale-[1.01] hover:shadow-[0_0_25px_rgba(255,255,255,0.1)] animate-fade-in border border-[#4A4F53]">
      
      {/* Header row with Icon and Tabs */}
      <div className="flex items-center gap-4 mb-6">
        {/* Icon (HelpCircle as per Figma) */}
        <div className="p-2 bg-black rounded-full text-white">
          <HelpCircle size={18} />
        </div>
        
        {/* Tabs Group */}
        <div className="flex gap-3">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeTab === tab.id
                  ? "bg-gradient-to-r from-gray-900 to-black text-white shadow-lg"
                  : "bg-[#181B1F] text-gray-300 hover:text-white hover:bg-[#2F3338]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content Area with Custom Scrollbar Styles for Firefox */}
      <div
        className="bg-[#1E2227] text-gray-300 rounded-xl p-4 shadow-inner max-h-48 overflow-y-auto"
        // Style for Firefox scrollbar (Webkit is handled in index.css)
        style={{ scrollbarWidth: "thin", scrollbarColor: "#444 #1E2227" }}
      >
        {tabs.find((tab) => tab.id === activeTab)?.content}
      </div>
    </div>
  );
};

export default Tabs;