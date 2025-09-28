import React, { useEffect, useState } from "react";
import storiesData from "../data/stories.json";
import "./StoryList.css";

const StoryList = ({ onSelectStory }) => {
  const [stories, setStories] = useState([]);

  useEffect(() => {
    // simulate fetching from external file
    setStories(storiesData);
  }, []);

  return (
    <div className="story-list">
      {stories.map((story) => (
        <div
          key={story.id}
          className="story-thumbnail"
          onClick={() => onSelectStory(story.id)}
        >
          <img src={story.imageUrl} alt={`Story ${story.id}`} />
        </div>
      ))}
    </div>
  );
};

export default StoryList;
