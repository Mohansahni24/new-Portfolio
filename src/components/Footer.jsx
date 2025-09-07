import React from 'react'

const Footer = () => {
  return (
    <div className='footer' id="certifications">
        <div className='footer-inner-wrapper'>
        <div className='page-center'>

                 <div className='footer-top'>
                     <div className='footer-top-left'>
                        <h3>Mohan Sahni</h3>
                        <div className='cs-socials'>
                            <div className='heading'>
                                <p> Follow me on</p>
                               </div>
                            <div className='social-icons'>
                            <a href='#'  rel='noopener noreferrer'>
                                <i className='fa-brands fa-facebook'></i>
                            </a>
                            <a href='#'  rel='noopener noreferrer'>
                                <i className='fa-brands fa-instagram'></i>
                            </a>
                            <a href='https://www.linkedin.com/in/mohansahani0101/' target='_blank' rel='noopener noreferrer'>
                             <i className='fa-brands fa-linkedin'></i>
                             </a>
                            </div>          
                        </div>
                     </div>
                     <div className='footer-top-right'>
                           <div className='footer-top-right-content'>
                               <h4>Made with <i className='fa-solid fa-heart'></i> by Mohan Sahni</h4>
                           </div>
                     </div>
                 </div>

                 <div className='footer-bottom'>

                 <p>Copyright &copy; 2025 Mohan Sahni. All rights reserved.</p>

                 </div>
        </div>

        </div>
    </div>
  )
}

export default Footer