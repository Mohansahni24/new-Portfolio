import React from 'react' 
import webPImg from '../assets/images/Webplant-logo.webp';
import tosQImg from '../assets/images/Todquest-logo.png';



const WorkExperiance = () => { return (
  <div id="experience" className="work-experiance section">

     <div className="work-experiance-inner-wrapper">
      <div className="page-center">

      <div class="Card-top-wrapper">
        <h2>My Work Experience</h2>
      <p>Below is a list of organizations where I have gained professional experience. Each role has helped me grow my skills and contribute meaningfully to various projects.</p></div>

          <div className="inner-wrapper">
              <div className="module__inner">
                  <div className="timeline timeline--valign-center timeline--light txt--light">
                      <div className="timeline__bar"></div>
  
                      <div className="timeline__item clear timeline__item--left">
                          <div className="timeline__box">
                              <div className="timeline__badge badge badge--large badge--accent">Sep 2024 - Present</div>
  
                              <div className="timeline__content">
                                  <div className="timeline__text small-text clear">
                                      <h3><a href="https://www.thewebplant.com/">The Webplant Pvt. Ltd.</a></h3>
                                      <p>At The Webplant Pvt. Ltd., I work as a Frontend Developer focused on building and maintaining dynamic, responsive web applications using modern JavaScript technologies.</p>
                                  </div>
  
                                  <div className="timeline__img">
                                  <a href="https://www.thewebplant.com/" target='_blank'>
                                   <img
                                          src={webPImg}
                                          alt="Describe your image"
                                          
                                          width="190"
                                          height="200"
                                          loading="lazy"
                                          className="timeline__img-tag"
                                      /></a>
                                     
                                  </div>
                              </div>
                          </div>
  
                          <div className="timeline__dot">
                              <div className="ttip-holder">
                                  <div className="ttip ttip--accent" data-popper-placement="right" style={{position: "absolute", inset: "0px auto auto 0px", margin: 0, transform: "translate(70px, 12px)"}}>Sep 2024 - Present</div>
                              </div>
                          </div>
                      </div>
  
                      <div className="timeline__item clear timeline__item--right">
                          <div className="timeline__box">
                              <div className="timeline__badge badge badge--large badge--accent" style={{textAlign:'right'}}>May 2024 - Aug 2024</div>
  
                              <div className="timeline__content">
                                  <div className="timeline__text small-text clear">
                                      <h3><a href="https://www.todquestenterprises.com/" target='_blank'>Todquest Enterprises</a></h3>
                                <p>Develop modern web applications leveraging the use of  JavaScript, React and Redux Toolkit to deliver dynamic, responsive user experiences.</p>

                                  </div>
  
                                  <div className="timeline__img todquest-img">
                                    <a href="https://www.todquestenterprises.com/" target='_blank'>
                                      <img
                                          src={tosQImg}
                                          alt="Describe your image"
                                         
                                          width="190"
                                          height="200"
                                          loading="lazy"
                                          className="timeline__img-tag"
                                      />
                                      </a>
                                  </div>
                              </div>
                          </div>
  
                          <div className="timeline__dot">
                              <div className="ttip-holder">
                                  <div
                                      className="ttip ttip--accent"
                                      data-popper-placement="left"
                                      style={{position: "absolute", inset: "0px 0px auto auto", margin: 0, transform: "translate(-70px, 12px)"}}
                                      data-popper-reference-hidden=""
                                      data-popper-escaped=""
                                  >
                                      May 2024 - Aug 2024
                                  </div>
                              </div>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      </div>
      </div>
  </div>
  ) } 
  
  export default WorkExperiance
  