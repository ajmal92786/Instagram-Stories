import { useEffect, useState } from "react";
import storiesData from "../data/stories.json";
import "./StoryViewer.css";

const StoryViewer = ({ initialStoryId, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(
    storiesData.findIndex((s) => s.id === initialStoryId)
  );
  const [loading, setLoading] = useState(true);

  const currentStory = storiesData[currentIndex];

  // Auto-advance after 5s
  useEffect(() => {
    const timer = setTimeout(() => {
      handleNext();
    }, 5000);
    return () => clearTimeout(timer);
  }, [currentIndex]);

  const handleNext = () => {
    if (currentIndex < storiesData.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      onClose(); // close if last story ends
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <div className="story-viewer">
      <button className="close-btn" onClick={onClose}>
        ✕
      </button>

      <div className="story-content">
        {loading && <div className="loader">Loading...</div>}
        <img
          src={currentStory.imageUrl}
          alt="Story"
          onLoad={() => setLoading(false)}
          className={`story-img ${loading ? "hidden" : ""}`}
        />

        {/* Navigation overlays */}
        <div className="nav left" onClick={handlePrev}></div>
        <div className="nav right" onClick={handleNext}></div>
      </div>
    </div>
  );
};

export default StoryViewer;
