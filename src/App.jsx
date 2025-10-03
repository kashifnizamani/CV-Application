import { useState } from "react"
import './App.css'
import EducationalInfo from './components/educationalInfo'
import ExperienceInfo from './components/experienceInfo'
import PersonalInfo from './components/personalInfo'

function App() {
     const [personalInfo, setPersonalInfo] = useState({
      name: "", email: "", phone: ""
     });

  return (
    <div className='body'>
 
    
    <form>
      <h2>Personal Info</h2>

      <PersonalInfo personalInfo = {personalInfo} setPersonalInfo = {setPersonalInfo} />
      <h2>Education</h2>
      <EducationalInfo/>
      <h2>Experience</h2>
      <ExperienceInfo/>
      <button className='submit'> Submit</button>
    </form>

    <div className='CV'>
    <h1 className="headingName">
     {personalInfo.name}
    </h1>
    <br />
    <h3>{personalInfo.email + " | " + [personalInfo.phone]}</h3>

    </div>
   
    </div>
  )
}

export default App
