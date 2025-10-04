import { useState } from "react";
import "./App.css";
import EducationalInfo from "./components/educationalInfo";
import ExperienceInfo from "./components/experienceInfo";
import PersonalInfo from "./components/personalInfo";

function App() {
  const [personalInfo, setPersonalInfo] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [educationalInfo, setEducationalInfo] = useState({
    name: "",
    major: "",
    description: "",
  });

  const [experienceInfo, setExperienceInfo] = useState({
    name: "",
    position: "",
    description: "",
  });

  return (
    <div className="body">
      <form>
        <h2>Personal Info</h2>

        <PersonalInfo
          personalInfo={personalInfo}
          setPersonalInfo={setPersonalInfo}
        />
        <h2>Education</h2>
        <EducationalInfo
          educationalInfo={educationalInfo}
          setEducationalInfo={setEducationalInfo}
        />
        <h2>Experience</h2>
        <ExperienceInfo
          experienceInfo={experienceInfo}
          setExperienceInfo={setExperienceInfo}
        />
        <button className="submit"> Submit</button>
      </form>

      <div className="CV">

        <div className="info personal ">
          <div className="headingName">{personalInfo.name}</div>
          
          <div className="contact">{personalInfo.email + " | " + [personalInfo.phone]}</div>
        </div>
      

        <span className="info educational">
            <h2>Education</h2>

           <div className="schoolName"> {educationalInfo.name}</div>
           <div className="major">{educationalInfo.major}</div>
           <p className="description">{educationalInfo.description}</p>

        </span>

        <div className="info experience">
          <h2>Experience</h2>

           <div className="instituteName"> {experienceInfo.name}</div>
           <div className="position">{experienceInfo.position}</div>
           <p className="description">{experienceInfo.description}</p>

        </div>


        
      </div>
    </div>
  );
}

export default App;
