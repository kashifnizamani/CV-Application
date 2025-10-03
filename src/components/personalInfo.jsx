

export default function PersonalInfo({personalInfo, setPersonalInfo}){

    return (
        <>
        
            <label htmlFor="name">Name</label>
            <input type="text" className="name" 
            value={personalInfo.name}
            onChange={(e) => setPersonalInfo({...personalInfo, name: e.target.value})}
            />
            <label htmlFor="email">Email</label>
            <input type="email" 
            value={personalInfo.email}
            onChange={(e) => setPersonalInfo({...personalInfo, email: e.target.value})}
            />
            <label htmlFor="number">Phone Number</label>
            <input type="number" 
             value={personalInfo.phone}
            onChange={(e) => setPersonalInfo({...personalInfo, phone: e.target.value})}
            />
        
        </>
    )
}
