import React from 'react'
import omniFoodImg from '../assets/images/ominfood.png';
import WorldWiseImg from '../assets/images/world-wise.png';
import reactQuizImg from '../assets/images/reactQuiz.png';
import retlifyImg from '../assets/images/retlify.png';



function Projects() {
return (
  <>
      <div id="projects" className='projects Cards section'>
    <div className='profile-card-inner-wrapper'>
      <div className='page-center'>
        <div className='Card-top-wrapper'>
            <h2>My Projects</h2>
            <p>Here is a collection of projects I've built using HTML, CSS, JavaScript, and React.js <span className='mob-none'>These projects showcase my skills in front-end development.</span> </p>
        </div>
        <div className='Card-wrapper'>

               <a href="https://omnifood-339.netlify.app/" target='_blank'> 
                <div className='card'> 
                <img src={omniFoodImg} alt="" />
                <div className='page-content'>
                    <h1>Omnifood</h1>
                    <p>It's a fully responsive project developed using HTML, CSS, and JavaScript. It showcases modern UI designs and responsiveness across all screen sizes.</p>
                </div>
                </div>
              </a>
              

              <a href="https://worldwise-329.netlify.app/" target='_blank'> 
              <div className='card'> 
              <img src={WorldWiseImg } alt="" />
              <div className='page-content'>
                  <h1>WorldWise</h1>
                  <p>It's a modern  application built using JS, Redux, & Context API. This project demonstrates my skills in building state-driven UIs with efficient state management </p>        
                       </div>
              </div>
              </a>
              

              <a href="https://retlify.netlify.app/" target='_blank'> 
              <div className='card'> 
              <img src={retlifyImg} alt="" />
              <div className='page-content'>
                  <h1>Retlify</h1>
                  <p>It a record management system developed using the Redux Toolkit. This project showcases my ability to efficiently manage state in complex application</p>        
                        </div>
              </div>
              </a>

              <a href="https://mohan-quiz.netlify.app/" target='_blank'> 
              <div className='card'> 
              <img src={reactQuizImg} alt="" />
              <div className='page-content'>
                  <h1>React Quiz</h1>
                  <p>The React Quiz is an interactive quiz-based Application built using React, the Context API, and useReducer for state management. </p>              </div>
              </div>
              </a>

        </div>
            
        </div>
        </div>
                  <figure class="drk-theme"><svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1425.527" height="1128.632" viewBox="0 0 1425.527 1128.632"><defs><filter id="h3a" x="819.997" y="103.512" width="90.055" height="95.239" filterUnits="userSpaceOnUse"><feOffset input="SourceAlpha"></feOffset><feGaussianBlur stdDeviation="8" result="b"></feGaussianBlur><feFlood flood-color="#0094ff"></feFlood><feComposite operator="in" in2="b"></feComposite><feComposite in="SourceGraphic"></feComposite></filter><filter id="h3c" x="1043.249" y="0" width="382.278" height="525.203" filterUnits="userSpaceOnUse"><feOffset input="SourceAlpha"></feOffset><feGaussianBlur stdDeviation="8" result="d"></feGaussianBlur><feFlood flood-color="#0094ff"></feFlood><feComposite operator="in" in2="d"></feComposite><feComposite in="SourceGraphic"></feComposite></filter><filter id="h3e" x="1076.817" y="992.696" width="148.09" height="134.845" filterUnits="userSpaceOnUse"><feOffset input="SourceAlpha"></feOffset><feGaussianBlur stdDeviation="8" result="f"></feGaussianBlur><feFlood flood-color="#0094ff"></feFlood><feComposite operator="in" in2="f"></feComposite><feComposite in="SourceGraphic"></feComposite></filter><filter id="h3g" x="0" y="603.425" width="382.278" height="525.208" filterUnits="userSpaceOnUse"><feOffset input="SourceAlpha"></feOffset><feGaussianBlur stdDeviation="8" result="h"></feGaussianBlur><feFlood flood-color="#0094ff"></feFlood><feComposite operator="in" in2="h"></feComposite><feComposite in="SourceGraphic"></feComposite></filter></defs><g transform="translate(666.763 -256.625)"><g transform="matrix(1, 0, 0, 1, -666.76, 256.62)" filter="url(#h3a)"><path d="M74.08,38.3,98.5,0l19.718,38.3H74.29" transform="translate(846.5 247.78) rotate(-90)" fill="none" stroke="#0065ff" stroke-width="2.5"></path></g><g transform="matrix(1, 0, 0, 1, -666.76, 256.62)" filter="url(#h3c)"><path d="M133.24,485.079,465.134,380.411,433.961,12.86,133.24,485.079" transform="translate(935.06 14.93)" fill="none" stroke="#0065ff" stroke-width="2.5"></path></g><g transform="matrix(1, 0, 0, 1, -666.76, 256.62)" filter="url(#h3e)"><path d="M82.35,109l42.782,83.089L178.111,109Z" transform="translate(1020.52 908.95)" fill="none" stroke="#0065ff" stroke-width="2.5"></path></g><g transform="matrix(1, 0, 0, 1, -666.76, 256.62)" filter="url(#h3g)"><path d="M331.894,0,31.2,472.219,0,102.462,331.894,0" transform="translate(25.33 628.62)" fill="none" stroke="#0065ff" stroke-width="2.5"></path></g></g></svg></figure>

      </div>
  </>
)
}

export default Projects;