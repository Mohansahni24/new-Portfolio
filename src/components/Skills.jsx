import React from "react";

function Skills() {
  return (
    <div className="profile-card  section" id="skills">
      <div className="profile-card-inner-wrapper"> 
      <div className="page-center"> 
        <div className="div3">
          <h2
            
          >
            MY SKILLS
          </h2>
          <div className="AllSkill" role="list" aria-label="Technical skills">
            <div role="listitem">
              <img src="/html5.png" alt="HTML5 logo" />
              <h3>HTML</h3>
            </div>
            <div role="listitem">
              <img src="/css.png" alt="CSS logo" />
              <h3>CSS</h3>
            </div>
            <div role="listitem">
              <img src="/javascript.png" alt="JavaScript logo" />
              <h3>JavaScript</h3>
            </div>
            <div role="listitem">
              <img src="/react-logo.png" alt="React logo" />
              <h3>React</h3>
            </div>
            <div role="listitem">
              <img src="/redux-logo.png" alt="Redux logo" />
              <h3>Redux</h3>
            </div>
            <div role="listitem">
              <img src="/c-logo.png" alt="C++ logo" />
              <h3>C++</h3>
            </div>
            <div role="listitem">
              <img src="/tailwind.png" alt="Tailwind CSS logo" />
              <h3>Tailwind</h3>
            </div>
            <div role="listitem">
              <img src="/Styled-Components.png" alt="Styled Components logo" />
              <h3>Styled Components</h3>
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}

export default Skills;
