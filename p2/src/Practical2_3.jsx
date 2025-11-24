<title>Develop a reusable Button component that accepts label and color as properties.
Implement this component in multiple sections of the application, such as for Submit
and Cancel actions.</title>
const Practical2_3 = () => {
    const Button = ({ label, color, clickHandle = () =>{} }) => {
        return (
        <button style={{backgroundColor: color,
        border: 'none',
        padding: '10px 20px',
        cursor: 'pointer',
        margin: '5px'}}
        onClick={clickHandle}>
            {label}
        </button>
        );
    };
    
    const handleSubmit = () => {
        alert('Form Submitted!');
    };
    
    const handleCancel = () => {
        alert('Action Cancelled!');
    };
    
    return (
        <div>
        <h2>Reusable Button Component Example</h2>
        <Button label="Submit" color="green" clickHandle={handleSubmit} />
        <Button label="Cancel" color="red" clickHandle={handleCancel} />
        </div>
    );
}
export default Practical2_3;