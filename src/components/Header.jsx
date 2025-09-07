import React, { useEffect, useState } from 'react'
import $ from 'jquery'
import circleCall from '../assets/images/circle-call.svg'
import { useJQuery } from '../hooks/useJQuery'

const Header = () => {
const [activeSection, setActiveSection] = useState('home');

useEffect(() => {
  const sectionIds = ['home', 'about', 'skills', 'projects', 'experience', 'certifications'];
  const handleScroll = () => {
    const scrollPosition = window.scrollY + window.innerHeight / 3;
    let currentSection = 'home';
    for (let id of sectionIds) {
      const el = document.getElementById(id);
      if (el) {
        const { offsetTop, offsetHeight } = el;
        if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
          currentSection = id;
          break;
        }
      }
    }
    setActiveSection(currentSection);
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // set on mount
  return () => window.removeEventListener('scroll', handleScroll);
}, []);


useJQuery(($) => {
  // jQuery code here
  $('.header').on('click', function() {
    console.log('Header clicked with jQuery!');
  });

  // Smooth scroll for anchor links
  $('a[href^="#"]').on('click', function(e) {
    e.preventDefault();
    const target = $(this.getAttribute('href'));
    if (target.length) {
      $('html, body').animate({
        scrollTop: target.offset().top - 80
      }, 800);
    }
  });

  // Header scroll effect
  $(window).on('scroll', function() {
    if ($(window).scrollTop() > 100) {
      $('.header-bottom').addClass('scrolled');
    } else {
      $('.header-bottom').removeClass('scrolled');
    }
  });

  // Menu hover effects
  $('.header-bottom ul li a').hover(
    function() {
      $(this).addClass('hovered');
    },
    function() {
      $(this).removeClass('hovered');
    }
  );
}, []);

return (
  <>
    <div className="header">
      <div className='header-top'>
        <div className='page-center'>
          <a>
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="23" viewBox="0 0 22 23" fill="none">
              <path d="M11 0.5C4.93457 0.5 0 5.43457 0 11.5C0 17.5654 4.93457 22.5 11 22.5C17.0654 22.5 22 17.5654 22 11.5C22 5.43457 17.0654 0.5 11 0.5ZM11 21.4688C5.50322 21.4688 1.03125 16.9968 1.03125 11.5C1.03125 6.00322 5.50322 1.53125 11 1.53125C16.4968 1.53125 20.9688 6.00322 20.9688 11.5C20.9688 16.9968 16.4968 21.4688 11 21.4688ZM16.7529 13.5008C16.7529 13.5008 16.7529 13.5008 16.7529 13.5008L14.7321 12.3342C14.4227 12.1555 14.0617 12.1082 13.7155 12.2009C13.3694 12.2936 13.0804 12.5151 12.9018 12.8246C12.7981 13.0042 12.6166 13.2301 12.3404 13.2865C12.0885 13.338 11.8662 13.2881 11.6606 13.1338C10.9012 12.5639 9.93627 11.599 9.36624 10.8394C9.21198 10.6339 9.16201 10.4115 9.21353 10.1597C9.26999 9.88343 9.49588 9.70193 9.67545 9.59829C10.3153 9.2288 10.5353 8.40771 10.1659 7.76786L8.9992 5.74704C8.66504 5.16834 7.971 4.92561 7.34912 5.1698L7.32493 5.1793C6.35925 5.55841 5.6531 5.84935 5.36108 6.14137C4.83063 6.67186 4.29335 7.65898 4.74628 9.34933C5.62598 12.6325 9.86747 16.874 13.1507 17.7538C13.5965 17.8732 13.9933 17.9238 14.3458 17.9238C15.33 17.9238 15.9681 17.5295 16.3587 17.139C16.6507 16.847 16.9415 16.141 17.3206 15.1755L17.3303 15.151C17.5744 14.529 17.3316 13.835 16.7529 13.5008ZM16.3702 14.774L16.3606 14.7987C16.1777 15.2645 15.7972 16.2337 15.6294 16.4097C15.1372 16.902 14.393 17.019 13.4175 16.7577C10.4757 15.9694 6.53048 12.0242 5.74226 9.08241C5.48088 8.10697 5.59793 7.36275 6.08966 6.87106C6.2663 6.70271 7.23577 6.32214 7.70163 6.13926L7.72587 6.12972C7.76294 6.11499 7.80246 6.10738 7.84236 6.10729C7.94887 6.10729 8.04852 6.16324 8.10597 6.26271L9.27266 8.28349C9.35773 8.43091 9.30707 8.62006 9.15969 8.70514C8.64682 9.00124 8.30711 9.44442 8.20308 9.95304C8.09222 10.4952 8.20918 11.0157 8.54133 11.4584C9.1725 12.2994 10.2006 13.3275 11.0416 13.9586C11.4841 14.2907 12.0047 14.4077 12.5469 14.2968C13.0555 14.1928 13.4987 13.8531 13.7948 13.3402C13.8151 13.3051 13.8421 13.2744 13.8743 13.2498C13.9065 13.2252 13.9432 13.2073 13.9824 13.197C14.0215 13.1863 14.0623 13.1835 14.1025 13.1887C14.1427 13.1939 14.1814 13.207 14.2165 13.2272L16.2372 14.3939C16.3727 14.4722 16.4274 14.6285 16.3702 14.774Z" fill="#0F4D8B"/>
            </svg>
            +91 9990110229
          </a>
          <p>Mohansahani0011@gmail.com</p>
        </div>
      </div>

      <div className='header-bottom-outer-wrapper'>
        <div className='header-bottom'>
          <div className='header-bottom-wrapper'>
            <div className='page-center'>
            <a href='https://www.linkedin.com/in/mohansahani0101/' target='_blank'>Mohan Sahni</a>

              <ul>
                <li><a href="#home" className={activeSection === 'home' ? 'active' : ''}>Home</a></li>
                <li><a href="#about" className={activeSection === 'about' ? 'active' : ''}>About</a></li>
                <li><a href="#skills" className={activeSection === 'skills' ? 'active' : ''}>Skills</a></li>
                <li><a href="#projects" className={activeSection === 'projects' ? 'active' : ''}>Projects</a></li>
                <li><a href="#experience" className={activeSection === 'experience' ? 'active' : ''}>Experience</a></li>
                <li><a href="#certifications" className={activeSection === 'certifications' ? 'active' : ''}>Certification</a></li>

              </ul>

              

              <div class="btn-trigger hamburger-menu" id="btn07">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
            </div>
          </div>
        </div>
      </div>


      <div className='mobile-menu-wrapper'>
        <div className='mobile-menu-overlay'></div>
        <div className='page-center'>
      <div className='inner-wrapper'>
              <h4>Mohan Sahni</h4>
              <ul>
                <li>
                  
                  <a href="#home" className={activeSection === 'home' ? 'active' : ''}>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48px" height="48px" baseProfile="basic"><path fill="#52cccc" d="M22.75,4.75v8.594l-15,6.888v20.5c0.781,0.781,1.219,1.219,2,2l13,0.018h15.5 c0.781-0.781,1.219-1.219,2-2v-28L22.75,4.75z" opacity=".15"/><path fill="#52cccc" d="M24.25,41.5h-0.5v-2h0.5V41.5z M25.5,39.5H25v2h0.5V39.5z M26.75,39.5h-0.5v2h0.5V39.5z M28,39.5h-0.5v2H28V39.5z M29.25,39.5h-0.5v2h0.5V39.5z M30.5,39.5H30v2h0.5V39.5z M31.75,39.5h-0.5v2h0.5V39.5z M33,39.5h-0.5v2 H33V39.5z M34.25,39.5h-0.5v2h0.5V39.5z M35.5,39.5H35v2h0.5V39.5z M36.75,39.5h-0.5v2h0.5V39.5z M38,39.5h-0.5v2H38V39.5z" opacity=".8"/><path fill="#52cccc" d="M10.442,41.5h-0.5v-2h0.5V41.5z M11.621,39.5h-0.5v2h0.5V39.5z M12.799,39.5h-0.5v2h0.5 V39.5z M13.977,39.5h-0.5v2h0.5V39.5z M15.155,39.5h-0.5v2h0.5V39.5z" opacity=".8"/><rect width="7" height="8" x="28" y="28" fill="#52cccc" opacity=".8"/><polygon fill="#52cccc" points="28,13 28,24 35,24 35,16.276" opacity=".8"/><path fill="#52cccc" d="M9.267,26h-0.5v-2h0.5V26z M10.539,24h-0.5v2h0.5V24z M11.811,24h-0.5v2h0.5V24z M13.082,24h-0.5v2h0.5V24z M14.354,24h-0.5v2h0.5V24z M15.625,24h-0.5v2h0.5V24z M16.896,24h-0.5v2h0.5V24z M18.168,24h-0.5v2h0.5 V24z M19.439,24h-0.5v2h0.5V24z M20.711,24h-0.5v2h0.5V24z M21.983,24h-0.5v2h0.5V24z" opacity=".8"/><path fill="#52cccc" d="M42.3,14.614l1.615-0.904L22.75,3.887l-1.685,0.872L22.5,5.425v7.208L4.089,21.088l1.658,0.888 L7.5,21.171V31l-1,1.036l0,9.232L9.232,44h5.808l0.973-1.014l6.969,0.004L23.959,44h14.808l2.732-2.732l0-16.232L40.5,24V13.778 L42.3,14.614z M9.854,42.482L8,40.628V20.942l14.75-6.773v16.706h-6.875v11.611L9.854,42.482z M22.75,42.49l-6.625-0.004V31.125 h6.625V42.49z M40,40.646L38.146,42.5L23,42.49V5.657l17,7.889V40.646z"/></svg>
                    Home
                  </a>
                </li>


                <li><a href="#about" className={activeSection === 'about' ? 'active' : ''}><svg
                    stroke="currentColor"
                    fill="currentColor"
                    strokeWidth="0"
                    version="1"
                    viewBox="0 0 48 48"
                    enableBackground="new 0 0 48 48"
                    height="1em"
                    width="1em"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path fill="#FF9800" d="M22,38c-4.8,0-5-7-5-7v-6h10v6C27,31,26.8,38,22,38z"></path>
                    <g fill="#FFA726">
                      <circle cx="31" cy="19" r="2"></circle>
                      <circle cx="13" cy="19" r="2"></circle>
                    </g>
                    <path fill="#FFB74D" d="M31,13c0-7.6-18-5-18,0c0,1.1,0,5.9,0,7c0,5,4,9,9,9s9-4,9-9C31,18.9,31,14.1,31,13z"></path>
                    <path fill="#424242" d="M22,4c-6.1,0-10,4.9-10,11c0,0.8,0,2.3,0,2.3l2,1.7v-5l12-4l4,4v5l2-1.7c0,0,0-1.5,0-2.3c0-4-1-8-6-9l-1-2 H22z"></path>
                    <g fill="#784719">
                      <circle cx="26" cy="19" r="1"></circle>
                      <circle cx="18" cy="19" r="1"></circle>
                    </g>
                    <path fill="#009688" d="M27,31L27,31c0,0-1.8,2-5,2s-5-2-5-2S6,33,6,44h32C38,33,27,31,27,31z"></path>
                    <g fill="#FF9800">
                      <rect x="36.1" y="6.1" transform="matrix(.707 .707 -.707 .707 19.787 -25.77)" width="9.9" height="9.9"></rect>
                      <rect x="36" y="6" width="10" height="10"></rect>
                    </g>
                    <circle fill="#FFEB3B" cx="41" cy="11" r="3"></circle>
                  </svg>About</a></li>



                <li><a href="#skills" className={activeSection === 'skills' ? 'active' : ''}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="46" height="46" viewBox="0 0 120 120">
                        <g>
                          <path
                            fill="#6BCB77"
                            d="M66.7,31.5c-0.2-0.8,0-1.7,0.6-2.3l11.6-11.6c0.6-0.6,1.5-0.8,2.3-0.6l8.2,2.2l-9.3,9.3
                              c-0.6,0.6-0.8,1.5-0.6,2.3l1.7,6.4c0.2,0.8,0.9,1.5,1.7,1.7l6.4,1.7c0.8,0.2,1.7,0,2.3-0.6l9.3-9.3l2.2,8.2c0.2,0.8,0,1.7-0.6,2.3
                              L90.8,52.7c-0.6,0.6-1.5,0.8-2.3,0.6l-9.6-2.6L50.8,78.9l2.6,9.6c0.2,0.8,0,1.7-0.6,2.3l-11.6,11.6c-0.6,0.6-1.5,0.8-2.3,0.6
                              l-8.2-2.2l9.3-9.3c0.6-0.6,0.8-1.5,0.6-2.3l-1.7-6.4c-0.2-0.8-0.9-1.5-1.7-1.7l-6.4-1.7c-0.8-0.2-1.7,0-2.3,0.6l-9.3,9.3L17,81.2
                              c-0.2-0.8,0-1.7,0.6-2.3l11.6-11.6c0.6-0.6,1.5-0.8,2.3-0.6l9.6,2.6l28.1-28.1L66.7,31.5z"
                          />
                          <polygon
                            fill="#E8E9EA"
                            points="102.4,98.1 98.1,102.4 92.5,99.3 91,95.4 56.2,60.6 60.6,56.2 95.3,90.9 99.2,92.4"
                          />
                          <path
                            fill="#4D96FF"
                            d="M55.9,42.4L31.5,18c-0.6-0.6-1.6-0.5-2.3,0.1L18.1,29.2c-0.7,0.7-0.7,1.7-0.1,2.3l24.4,24.4
                              c0.6,0.6,1.6,0.5,2.3-0.1h0c0.7-0.7,1.7-0.7,2.3-0.1l0.6,0.6c0.6,0.6,0.5,1.6-0.1,2.3l0,0c-0.7,0.7-0.7,1.7-0.1,2.3l5.9,5.9
                              c0.6,0.6,1.6,0.5,2.3-0.1l11.1-11.1c0.7-0.7,0.7-1.7,0.1-2.3l-5.9-5.9c-0.6-0.6-1.6-0.5-2.3,0.1l0,0c-0.7,0.7-1.7,0.7-2.3,0.1
                              L55.6,47c-0.6-0.6-0.5-1.6,0.1-2.3l0,0C56.4,44,56.5,43,55.9,42.4z"
                          />
                        </g>
                      </svg>
                      Skills
                    </a></li>



                <li><a href="#projects" className={activeSection === 'projects' ? 'active' : ''}>
                  <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" width="46" height="46" viewBox="0 0 50 50" data-name="Layer 1" id="Layer_1">
                    <defs id="element_60541dce">
                      <style id="element_7ae0a2ed">{`.cls-1{fill:#231f20;}.cls-2{fill:#ffffff;}.cls-3{fill:#ffba50;}.cls-4{fill:#7cc05b;}`}</style>
                    </defs>
                    <title id="element_a0557239" />
                    <path className="cls-1" d="M36.558,27.615a8.887,8.887,0,0,0-3.338.652V7a2.5,2.5,0,0,0-2.5-2.5H7A2.5,2.5,0,0,0,4.5,7V43A2.5,2.5,0,0,0,7,45.5H30.72a2.5,2.5,0,0,0,1.916-.918,8.938,8.938,0,1,0,3.922-16.967Z" id="element_36790b4d" />
                    <path className="cls-2" d="M30.72,44.5H7A1.5,1.5,0,0,1,5.5,43V7A1.5,1.5,0,0,1,7,5.5H30.72A1.5,1.5,0,0,1,32.22,7V28.743a8.969,8.969,0,0,0-1.51,1.064V8.344a1.5,1.5,0,0,0-1.5-1.5H8.51a1.5,1.5,0,0,0-1.5,1.5V39.363a1.5,1.5,0,0,0,1.5,1.5H28.724a9,9,0,0,0,3.023,3.221A1.5,1.5,0,0,1,30.72,44.5Z" id="element_6b93daa4" />
                    <path className="cls-3" d="M29.727,30.8a8.884,8.884,0,0,0-1.472,9.065H8.51a.5.5,0,0,1-.5-.5V8.344a.5.5,0,0,1,.5-.5h20.7a.5.5,0,0,1,.5.5V30.713A.492.492,0,0,0,29.727,30.8Z" id="element_6864796d" />
                    <path className="cls-1" d="M13.1,10.589a3.577,3.577,0,1,0,3.576,3.577A3.582,3.582,0,0,0,13.1,10.589Z" id="element_95ae7567" />
                    <path className="cls-2" d="M13.1,16.742a2.577,2.577,0,1,1,2.576-2.576A2.58,2.58,0,0,1,13.1,16.742Z" id="element_b0265116" />
                    <circle className="cls-1" cx="13.099" cy="23.854" r="3.576" id="element_89bd1682" />
                    <circle className="cls-2" cx="13.099" cy="23.854" r="2.576" id="element_2a12b45d" />
                    <path className="cls-1" d="M13.1,29.965a3.577,3.577,0,1,0,3.576,3.577A3.581,3.581,0,0,0,13.1,29.965Z" id="element_150b70d0" />
                    <path className="cls-2" d="M13.1,36.118a2.577,2.577,0,1,1,2.576-2.576A2.58,2.58,0,0,1,13.1,36.118Z" id="element_676b363c" />
                    <path className="cls-1" d="M20.2,41.946H17.522a.5.5,0,0,0,0,1H20.2a.5.5,0,1,0,0-1Z" id="element_36d8cb99" />
                    <path className="cls-4" d="M36.558,44.5A7.943,7.943,0,1,1,44.5,36.557,7.953,7.953,0,0,1,36.558,44.5Z" id="element_dd7e060e" />
                    <path className="cls-1" d="M27.7,13.666H18.525a.5.5,0,0,0,0,1H27.7a.5.5,0,0,0,0-1Z" id="element_80274450" />
                    <path className="cls-1" d="M14.083,12.984l-1.149,1.149-.443-.443a.5.5,0,1,0-.707.707l.8.8a.5.5,0,0,0,.707,0l1.5-1.5a.5.5,0,0,0-.707-.707Z" id="element_e526d402" />
                    <path className="cls-1" d="M27.7,23.354H18.525a.5.5,0,0,0,0,1H27.7a.5.5,0,1,0,0-1Z" id="element_b98d1533" />
                    <path className="cls-1" d="M14.083,22.672l-1.149,1.149-.443-.443a.5.5,0,1,0-.707.707l.8.8a.5.5,0,0,0,.707,0l1.5-1.5a.5.5,0,0,0-.707-.707Z" id="element_479252f2" />
                    <path className="cls-1" d="M25,33.042H18.525a.5.5,0,0,0,0,1H25a.5.5,0,0,0,0-1Z" id="element_d4b7220d" />
                    <path className="cls-1" d="M14.083,32.36l-1.149,1.149-.443-.443a.5.5,0,1,0-.707.707l.8.8a.5.5,0,0,0,.707,0l1.5-1.5a.5.5,0,1,0-.707-.707Z" id="element_9bca75d4" />
                    <path className="cls-1" d="M39.875,33.932,36.1,37.7,34.272,35.87a.5.5,0,0,0-.707.707l2.187,2.186a.5.5,0,0,0,.707,0l4.123-4.124a.5.5,0,0,0-.707-.707Z" id="element_4f6046c9" />
                  </svg>
                  Projects
                </a></li>


                <li><a href="#experience" className={activeSection === 'experience' ? 'active' : ''}> 
              
                      
                <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="46" height="46" viewBox="0 0 128 128" aria-hidden="true" role="img" class="iconify iconify--noto" preserveAspectRatio="xMidYMid meet">

                    <path d="M23.36 116.32v-7.42c7.4-1.9 67.86 0 81.28 0v7.42c0 4.24-18.2 7.68-40.64 7.68s-40.64-3.44-40.64-7.68z" fill="#8b5738">

                    </path>

                    <ellipse cx="64" cy="108.48" rx="40.64" ry="7.68" fill="#ffb17a">

                    </ellipse>

                    <ellipse cx="64" cy="108.48" rx="40.64" ry="7.68" fill="#cc8552">

                    </ellipse>

                    <path d="M69.96 65.49c-.75-.31-1.07-.92-1.07-1.73c0-.81.25-1.39.98-1.64c4.61-1.86 27.77-10.73 27.77-38.36l-.18-4.82l-66.98-.08l-.12 5.07c0 26.79 23.08 36.25 27.68 38.11c.75.31 1.22.82 1.22 1.73s-.39 1.39-1.13 1.64c-4.61 1.86-27.77 10.73-27.77 38.36a6.95 6.95 0 0 0 5.34 6.5c5.04 1.19 14.38 2.57 30.53 2.57c13.91 0 21.7-1.01 26.03-2.03c3.08-.73 5.29-3.44 5.36-6.6l.01-.61c.01-26.79-23.06-36.25-27.67-38.11z" opacity=".75" fill="#81d4fa">

                    </path>

                    <path d="M97.46 18.94l-66.98-.08l-.11 4.52S37.62 27.1 64 27.1s33.63-3.72 33.63-3.72l-.17-4.44z" opacity=".39" fill="#1d44b3">

                    </path>

                    <path d="M23.36 17.94v-7.87c7.18-.96 70.91 0 81.28 0v7.87c0 3.36-18.2 6.08-40.64 6.08s-40.64-2.72-40.64-6.08z" fill="#8b5738">

                    </path>

                    <ellipse cx="64" cy="10.08" rx="40.64" ry="6.08" fill="#cc8552">

                    </ellipse>

                    <g>

                    <path d="M90.59 108.57c.92-.27 1.42-1.31.97-2.16c-3.14-5.94-16.54-6.11-21.61-17.27c-3.38-7.45-3.57-17.81-3.67-22.24c-.14-5.99 2.85-7.28 2.85-7.28c14.16-5.7 24.57-18.86 25.17-30.61c.06-1.17-22.18 9.17-29.83 10.66c-14.14 2.76-28.23-.87-28.31-.37c5.24 11.47 15.79 17.46 22.86 20.32c1.68.69 4.46 3.3 4.37 11.14c-.07 5.61-.77 20.4-10.44 26.69c-3.64 2.37-11.69 5.84-13.19 9.61c-.33.83.14 1.77 1.01 1.99c2.76.7 11.18 1.93 24.27 1.93c10.29.01 20.45-.93 25.55-2.41z" fill="#ffca28">

                    </path>

                    <path d="M42.37 43.29c5.36 2.77 17.12 6.72 22.92 4.72s28.23-16.01 29-19c.96-3.7-26 5.71-35.49 7.91c-6.43 1.49-18.71.72-21.47 1.3c-2.75.57.11 2.52 5.04 5.07z" fill="#e2a610">

                    </path>

                    </g>

                    <g opacity=".6">

                    <path d="M45.79 37.66c1.26 2.94 3.56 9.61.56 10.75c-3 1.15-7.39-3.11-9.47-7.39s-1.89-9.96 1.25-10.05c3.14-.09 5.99 2.8 7.66 6.69z" fill="#ffffff">

                    </path>

                    </g>

                    <g opacity=".6">

                    <path d="M42.9 80.6c-3.13 3.66-5.48 8.58-4.59 13.33c.94 5.01 5.6 3.63 7.22 2.36c5.16-4.05 3.75-9.24 7.74-15.07c.68-1 3.52-4.13 3.12-6.1c-.24-1.17-2.96-1.77-7.91.71c-2.18 1.1-3.97 2.9-5.58 4.77z" fill="#ffffff">

                    </path>

                    </g>

                    </svg>

                  Work Experience
                </a></li>

                <li><a href="#certifications" className={activeSection === 'certifications' ? 'active' : ''}>  
                <svg xmlns="http://www.w3.org/2000/svg" version="1.1" width="24" height="24">
<path d="M0 0 C7.92 0 15.84 0 24 0 C24 6.6 24 13.2 24 20 C22.35 20 20.7 20 19 20 C19 20.66 19 21.32 19 22 C17.35 22 15.7 22 14 22 C14 21.34 14 20.68 14 20 C9.38 20 4.76 20 0 20 C0 13.4 0 6.8 0 0 Z " fill="#EFF0ED" transform="translate(0,1)"/>
<path d="M0 0 C7.92 0 15.84 0 24 0 C24 6.6 24 13.2 24 20 C22.35 20 20.7 20 19 20 C19 20.66 19 21.32 19 22 C17.35 22 15.7 22 14 22 C14 21.34 14 20.68 14 20 C9.38 20 4.76 20 0 20 C0 13.4 0 6.8 0 0 Z M2 2 C2 6.95 2 11.9 2 17 C5.96 17 9.92 17 14 17 C13.67 14.69 13.34 12.38 13 10 C14.98 10 16.96 10 19 10 C18.67 12.31 18.34 14.62 18 17 C19.32 17 20.64 17 22 17 C22 12.05 22 7.1 22 2 C15.4 2 8.8 2 2 2 Z " fill="#F1C23C" transform="translate(0,1)"/>
<path d="M0 0 C1.98 0 3.96 0 6 0 C6 0.66 6 1.32 6 2 C6.66 2 7.32 2 8 2 C7.67 3.32 7.34 4.64 7 6 C6.01 6 5.02 6 4 6 C4 7.32 4 8.64 4 10 C1.29120665 11.35439668 -1.00933268 11.06501451 -4 11 C-4.6875 8.75 -4.6875 8.75 -5 6 C-3.6875 3.6875 -3.6875 3.6875 -2 2 C-1.34 2 -0.68 2 0 2 C0 1.34 0 0.68 0 0 Z " fill="#E6E8E9" transform="translate(9,5)"/>
<path d="M0 0 C3.96 0 7.92 0 12 0 C12 0.33 12 0.66 12 1 C10.35 1 8.7 1 7 1 C7 1.66 7 2.32 7 3 C6.34 3.61875 5.68 4.2375 5 4.875 C2.5430902 6.9991076 2.5430902 6.9991076 3 11 C5.64 11 8.28 11 11 11 C11.33 11.99 11.66 12.98 12 14 C8.04 14 4.08 14 0 14 C0 9.38 0 4.76 0 0 Z " fill="#FDFEFD" transform="translate(2,4)"/>
<path d="M0 0 C1.52090627 3.42203912 0.69860165 6.42936936 0 10 C0 10.66 0 11.32 0 12 C-1.65 12 -3.3 12 -5 12 C-5.33 8.04 -5.66 4.08 -6 0 C-3 -1 -3 -1 0 0 Z " fill="#F88B88" transform="translate(19,11)"/>
<path d="M0 0 C0.33 0 0.66 0 1 0 C1 6.27 1 12.54 1 19 C-0.98 19 -2.96 19 -5 19 C-5 18.01 -5 17.02 -5 16 C-3.68 16 -2.36 16 -1 16 C-1.01160156 14.92878906 -1.02320313 13.85757812 -1.03515625 12.75390625 C-1.04453299 11.35677257 -1.05363331 9.95963701 -1.0625 8.5625 C-1.07506836 7.50192383 -1.07506836 7.50192383 -1.08789062 6.41992188 C-1.09653588 4.61306441 -1.05220011 2.80612397 -1 1 C-0.67 0.67 -0.34 0.34 0 0 Z " fill="#F1BB23" transform="translate(23,2)"/>
<path d="M0 0 C0.66 0.99 1.32 1.98 2 3 C3.97747122 3.36297936 3.97747122 3.36297936 6.125 3.1875 C7.40375 3.125625 8.6825 3.06375 10 3 C10.33 3.99 10.66 4.98 11 6 C7.04 6 3.08 6 -1 6 C-0.67 4.02 -0.34 2.04 0 0 Z " fill="#ECF0F0" transform="translate(3,12)"/>
<path d="M0 0 C0.99 0 1.98 0 3 0 C3 0.99 3 1.98 3 3 C3.66 3 4.32 3 5 3 C5 3.99 5 4.98 5 6 C3.02 6 1.04 6 -1 6 C-0.67 4.02 -0.34 2.04 0 0 Z " fill="#BFCACA" transform="translate(6,10)"/>
<path d="M0 0 C0.99 0 1.98 0 3 0 C3 4.95 3 9.9 3 15 C1.68 14.67 0.36 14.34 -1 14 C-0.68289062 13.43796875 -0.36578125 12.8759375 -0.0390625 12.296875 C1.06874525 9.84803683 1.38975399 7.91612145 1.625 5.25 C1.69976563 4.45078125 1.77453125 3.6515625 1.8515625 2.828125 C1.90054687 2.22484375 1.94953125 1.6215625 2 1 C1.34 0.67 0.68 0.34 0 0 Z " fill="#ECEAE3" transform="translate(19,3)"/>
<path d="M0 0 C0.99 0 1.98 0 3 0 C3.33 1.98 3.66 3.96 4 6 C2.35 6 0.7 6 -1 6 C-1.042721 4.33388095 -1.04063832 2.66617115 -1 1 C-0.67 0.67 -0.34 0.34 0 0 Z " fill="#FE5961" transform="translate(15,17)"/>
<path d="M0 0 C1.98 0 3.96 0 6 0 C6.33 0.99 6.66 1.98 7 3 C4.36 3 1.72 3 -1 3 C-0.67 2.01 -0.34 1.02 0 0 Z " fill="#D7DCDE" transform="translate(9,5)"/>
<path d="M0 0 C0.99 0.33 1.98 0.66 3 1 C3.6875 3.0625 3.6875 3.0625 4 5 C2.35 5 0.7 5 -1 5 C-1.33 3.68 -1.66 2.36 -2 1 C-1.34 0.67 -0.68 0.34 0 0 Z " fill="#F16F72" transform="translate(16,10)"/>
</svg>Certification</a></li>



              </ul>
            </div>
            </div>
      </div>
    </div>
  </>
)
}

export default Header