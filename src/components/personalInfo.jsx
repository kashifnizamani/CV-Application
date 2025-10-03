
export default function PersonalInfo(){
    return (
        <>
        
            <label htmlFor="name">Name</label>
            <input type="text" className="name" />
            <label htmlFor="email">Email</label>
            <input type="email" />
            <label htmlFor="number">Phone Number</label>
            <input type="number" />
        
        </>
    )
}