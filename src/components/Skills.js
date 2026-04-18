import React, { useState } from 'react';

const Skills = () => {
  const [showAll, setShowAll] = useState(false);

  const skills = [
    'Network Administration',
    'React',
    'JavaScript',
    'Tailwind CSS',
    'HTML & CSS',
    'Troubleshooting',
    'Linux',
    'Cisco Networking',
  ];

  const visibleSkills = showAll ? skills : skills.slice(0, 4);

  return (
    <section className="section-card">
      <h2 className="section-heading">Skills</h2>
      <div className="flex flex-wrap gap-3 mt-2">
        {visibleSkills.map((skill, index) => (
          <span key={index} className="badge">{skill}</span>
        ))}
      </div>
      <button
        onClick={() => setShowAll(!showAll)}
        className="mt-4 text-blue-600 font-semibold hover:underline transition"
      >
        {showAll ? 'Show Less ▲' : 'Show More ▼'}
      </button>
    </section>
  );
};

export default Skills;