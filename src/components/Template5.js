import React from "react";

function Template5({ data }) {
  return (
    <div className="template5">

      <div className="top">

        <h1>{data.name}</h1>

        <p>
          {data.email} | {data.phone} | {data.location}
        </p>

      </div>

      {data.image && <img src={data.image} alt="profile" className="profile"/>}

      <div className="section">

        <h2>Summary</h2>
        <p>{data.summary}</p>

      </div>

      <div className="section">

        <h2>Skills</h2>
        <p>{data.skills}</p>

      </div>

      <div className="section">

        <h2>Education</h2>
        <p>{data.education}</p>

      </div>

      <div className="section">

        <h2>Experience</h2>
        <p>{data.experience}</p>

      </div>

      <div className="section">

        <h2>Projects</h2>
        <p>{data.projects}</p>

      </div>

    </div>
  );
}

export default Template5;