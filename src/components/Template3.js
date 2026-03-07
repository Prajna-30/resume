import React from "react";

function Template3({ data }) {
  return (
    <div className="template3">

      <div className="header">

        {data.image && <img src={data.image} alt="profile" className="profile"/>}

        <h1>{data.name}</h1>

        <p>{data.email} | {data.phone} | {data.location}</p>

      </div>

      <section>

        <h2>Professional Summary</h2>
        <p>{data.summary}</p>

      </section>

      <section>

        <h2>Skills</h2>
        <p>{data.skills}</p>

      </section>

      <section>

        <h2>Education</h2>
        <p>{data.education}</p>

      </section>

      <section>

        <h2>Experience</h2>
        <p>{data.experience}</p>

      </section>

      <section>

        <h2>Projects</h2>
        <p>{data.projects}</p>

      </section>

    </div>
  );
}

export default Template3;