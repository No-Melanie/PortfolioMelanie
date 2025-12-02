"use client" ;
import SkillCard from "../app/Components/SkillCards";

export default function SkillsSection() {
  
  const skillsData = [
    {
      icon: "fas fa-code",
      title: "Frontend Development",
      description: "HTML5, CSS3, JavaScript, React, TypeScript, Next.js, Tailwind"
    },
    {
      icon: "fas fa-paint-brush",
      title: "UI/UX Design",
      description: "Figma, Penpot, Sketch, Prototyping, User Research, Wireframing"
    },
    {
      icon: "fas fa-mobile-alt",
      title: "Responsive Design",
      description: "Mobile-First Approach, CSS Grid, Flexbox, Media Queries, Fluid Layouts"
    },
    {
      icon: "fas fa-user",
      title: "Client-Centric Workflow",
      description: "Clear Communication, Prototyping, Iterative Feedback, Requirement Gathering"
    }
  ];

  return (
    <div className="container">
      <div className="section-title fade-in">
        <h2>My Skills</h2>
      </div>

      <div className="skills-grid">
        {skillsData.map((skill, index) => (
          <SkillCard 
            key={index}
            icon={skill.icon}
            title={skill.title}
            description={skill.description}
          />
        ))}
      </div>
    </div>
    
  );
}

