import reactQuizImg from '../assets/images/JavaScript-Certificate.jpg';
import retlifyImg from '../assets/images/Road Side-Coder-Certification.jpg';

const Certificates = () =>{
    
    return (
        <>
           <div className="Certificates" id="certifications">
            <div className="Certificates-wrapper">

            
                <div className="page-center">
                <h2>Certifications</h2>
      <p>Below is the list of certifications that represent my technical education and trainings.</p>
   

                 <div className="Certificates-inner-wrapper">
         

                 <div className='front-end-certificates'>
                     <img src={retlifyImg} alt="" />
                     </div>

                    <div className='JS-Certificte'> 
                     <img src={reactQuizImg} alt="" />
                     </div>
                    
                </div>
                </div>
                </div>
           </div>
        
        </>

    )
}

export default Certificates;