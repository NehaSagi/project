import React from "react";
import ProfileCard from "./components/ProfileCard";

const App = () => {
  const userData = {
    name: "Alex Johnson",
    imageUrl: "https://randomuser.me/api/portraits/men/11.jpg",
    role: "Senior Developer",
    bio: "Experienced with building scalable web applications in agile teams.",
    location: {
      department: "Engineering",
      city: "New York, USA",
    },
    skills: ["React", "Node.js", "UI/UX", "Testing"],
    stats: {
      projects: 24,
      tasks: 56,
    },
  };

  return (
    <div>
      <ProfileCard user={userData} />
    </div>
  );
};

export default App;

