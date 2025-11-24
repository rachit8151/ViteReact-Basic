<title>Create a Counter App with “+” and “–” buttons using useState to manage the count
value.</title>
import { useState } from 'react'
import Button from './components/Button';
const Practical2_8 = () => {
    const [count, setCount] = useState(0);
    const handleInc = () => {
        setCount(count + 1);
    };
    const handleDec = () => {
        setCount(count - 1);
    };
    return (
        <div>
             <h2>Counter: {count}</h2>
            <Button onClick={handleInc} title='Inc +'/>
            <Button onClick={handleDec} title='Dec -'/>
        </div>
    )
}
export default Practical2_8;