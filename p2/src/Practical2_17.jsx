    <title>17.Create a Student Registration Form (fields: Name, Email, Course) as controlled
    components. Display submitted details on the page.</title>

    import { useState } from "react"
    const Practical2_17 = () => {
        const [name, setName] = useState("")
        const [email, setEmail] = useState("")
        const [course, setCourse] = useState("")
        const [student, setStudent] = useState([])

        const handleClick = () => {
            const newStudent = {
                name, email, course
            }
            setStudent([...student, newStudent])
            setName("")
            setEmail("")
            setCourse("")
        }

        return (
            <div>
                <input type="text" placeholder="Name" value={name} 
                    onChange={(event) => setName(event.target.value)}/>
                <input type="email" placeholder="Email" value={email} 
                    onChange={(event) => (setEmail(event.target.value))} />
                <select value={course} onChange={(e) => setCourse(e.target.value)}>
                    <option value="">Select Course</option>
                    <option value="MSc.IT">MSc.IT</option>
                    <option value="B.PHARM">B.PHARM</option>
                    <option value="BCA">BCA</option>
                    <option value="MBA">MBA</option>
                </select>
                <button onClick={handleClick}>Submit</button>

                <h2>Student Details</h2>
                <table border={1}>
                        <tr>
                            <th>S.No</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Course</th>
                        </tr>
                {student.map((item, index) => (
                    
                        <tr key={index}>
                            <td>{index + 1}</td>
                            <td>{item.name}</td>
                            <td>{item.email}</td>
                            <td>{item.course}</td>
                        </tr>
                    
                ))}
                </table>
            </div>
        )
    }
    export default Practical2_17