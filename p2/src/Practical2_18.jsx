<title>Build a Login Form that accepts email and password, 
storing the values in state and logging them in the console on submission.</title>

import { useState } from 'react' 
const Practical2_18 = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const handleSubmit = (event) => {
        event.preventDefault()
        console.log("Email: ", email)
        console.log("Password: ", password)
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type="email" placeholder="Email" value={email}
                    onChange={(event) => setEmail(event.target.value)} required/>
                <input type="password" placeholder="Password" value={password}
                    onChange={(event) => setPassword(event.target.value)} required/>
                <button type='submit'>Login</button>
            </form>
        </div>
        
    )
}
export default Practical2_18