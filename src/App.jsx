import './App.css';
import Header from './components/Header';
import  Banner from './components/Banner';
import About from './components/About';
import WorkExperiance from './components/WorkExperiance';
import FloatingMenus from './components/FloatingMenus';
import FloatingFlowers from './components/FloatingFlowers';
import DownloadButton from './components/DownloadButton';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Footer from './components/Footer';
import Certificates from './components/Certificates';
function App() {
  return (
    <div>
      <Header />
      <div className='main'> 
      
      <Banner />
      <About />
      <Skills />
      {/* <div className='proj-workExp-Wrapper'> */}
          <Projects />
          <WorkExperiance />
      {/* </div> */}
      <FloatingMenus />
      <FloatingFlowers />
      <DownloadButton />
      <Certificates/>
      <Footer />
    

      </div>
    </div>
  );
}

export default App;