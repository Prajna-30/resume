import React from "react";

function Template2({ data }) {
  return (
    <div className="template2">

      <div className="sidebar">

        {data.image && <img src={data.image} alt="profile" className="profile"/>}

        <h2>{data.name}</h2>

        <p>{data.email}</p>
        <p>{data.phone}</p>
        <p>{data.location}</p>

        <h3>Skills</h3>
        <p>{data.skills}</p>

        <h3>Links</h3>
        <p>{data.linkedin}</p>
        <p>{data.github}</p>

      </div>

      <div className="main">

        <h2>Summary</h2>
        <p>{data.summary}</p>

        <h2>Education</h2>
        <p>{data.education}</p>

        <h2>Experience</h2>
        <p>{data.experience}</p>

        <h2>Projects</h2>
        <p>{data.projects}</p>

      </div>

    </div>
  );
}

export default Template2;