<title>Create a Digital Clock using useEffect that updates every second.</title>

import { useState, useEffect } from 'react';
const Practical2_11 = () => {
    const [time, setTime] = useState(new Date());
    useEffect(() => {
        const intervalId = setInterval(() => {
            setTime(new Date());
        });
    }, []);
    return (
        <div>
            <h2>Digital Clock</h2>
            <p>{time.toLocaleTimeString()}</p>
        </div>
    );
}
export default Practical2_11;