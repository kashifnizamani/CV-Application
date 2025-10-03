
import './App.css'
import EducationalInfo from './components/educationalInfo'
import ExperienceInfo from './components/experienceInfo'
import PersonalInfo from './components/personalInfo'

function App() {
 

  return (
    <div className='body'>
 
    
    <form>
      <h2>Personal Info</h2>

      <PersonalInfo/>
      <h2>Education</h2>
      <EducationalInfo/>
      <h2>Experience</h2>
      <ExperienceInfo/>
      <button className='submit'> Submit</button>
    </form>

    <div className='CV'>


    </div>
   
    </div>
  )
}

export default App
