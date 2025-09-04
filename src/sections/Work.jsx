import React from "react";

export default function Work() {
  const projects = [
    {
      title: "Wokay",
      desc: "An all-in-one team chat and productivity app that lets you manage workspaces efficiently.",
      img: "https://via.placeholder.com/150",
    },
    {
      title: "Zenorizon",
      desc: "A system for modern software development. Organize projects, issues, and roadmaps.",
      img: "https://via.placeholder.com/150",
    },
  ];

  return (
    <section id="work" className="section">
      <h2 className="subtitle">recent work</h2>
      <div className="grid">
        {projects.map((proj, i) => (
          <div key={i} className="card">
            <img src={proj.img} alt={proj.title} className="card-img" />
            <h3 className="card-title">{proj.title}</h3>
            <p className="card-desc">{proj.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
