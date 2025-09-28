import React, { useState } from "react";
import StoryList from "./components/StoryList";
import StoryViewer from "./components/StoryViewer";
import "./App.css";

const App = () => {
  const [selectedStory, setSelectedStory] = useState(null);

  return (
    <div className="app">
      <h2>Instagram Stories Clone</h2>
      <StoryList onSelectStory={(id) => setSelectedStory(id)} />

      {selectedStory && (
        <StoryViewer
          initialStoryId={selectedStory}
          onClose={() => setSelectedStory(null)}
        />
      )}
    </div>
  );
};

export default App;
