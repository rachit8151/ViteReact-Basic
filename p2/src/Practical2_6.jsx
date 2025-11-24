<title>Create a ProfileCard component for a social networking site that displays a user's
name, age, and bio using props.</title>
import { useState } from 'react'
import Button from './components/Button';
import TextInput from './components/TextInput';
const Practical2_6 = () => {
    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [bio, setBio] = useState("");
    const [profile, setProfile] = useState([]);

    const pfName = (event) => {
        setName(event.target.value);
    };
    const pfAge = (event) => {
        setAge(event.target.value);
    };
    const pfBio = (event) => {
        setBio(event.target.value);
    };
    const handleSubmit = () => {
        setProfile({ name, age, bio });
    };
    return (
        <div>
            <TextInput value={name} onChange={pfName} placeholder="Enter Name: " />
            <TextInput value={age} onChange={pfAge} placeholder="Enter Age: " />
            <TextInput value={bio} onChange={pfBio} placeholder="Enter Bio: " />
            <Button onClick={handleSubmit} title='social networking site'>Submit</Button>
            <br>
            </br>
            <h3>ProfileCard</h3>
            {profile &&
                <div>
                    <p>name={profile.name}</p>
                    <p>price={profile.age}</p>
                    <p>description={profile.bio}</p>
                </div>}
        </div>
    );
}
export default Practical2_6