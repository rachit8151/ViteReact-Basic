<title>Build a Profile component for a social media profile page that takes props (name, age,
location) and uses props destructuring to display details.</title>
import { useState } from 'react'
import Button from './components/Button';
import TextInput from './components/TextInput';
const Practical2_7 = () => {
    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [location, setLocation] = useState("");
    const [profile, setProfile] = useState([]);

    const smName = (event) => {
        setName(event.target.value);
    };
    const smAge = (event) => {
        setAge(event.target.value);
    };
    const smLocation = (event) => {
        setLocation(event.target.value);
    };
    const handleSubmit = () => {
        setProfile({ name, age, location });
    }
    return (
        <div>
            <TextInput value={name} onChange={smName} placeholder="Enter Name: " />
            <TextInput value={age} onChange={smAge} placeholder="Enter Age: " />
            <TextInput value={location} onChange={smLocation} placeholder="Enter Location: " />
            <Button onClick={handleSubmit}>Submit</Button>
            <br>
            </br>
            <h3>Profile Social Media</h3>
            {profile &&
                <div>
                    <p>name={profile.name}</p>
                    <p>age={profile.age}</p>
                    <p>location={profile.location}</p>
                </div>}
        </div>
    );
}
export default Practical2_7;