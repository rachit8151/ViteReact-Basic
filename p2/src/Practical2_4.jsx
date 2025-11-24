<title>In a contact card app, display a user's name and phone number by passing them as
props from the parent component.</title>
const Practical2_4 = () => {
    const user = {
        name: "Rachit K Patel",
        phone: "9081687308"
    };
    
    return (
        <div>
            <h3>Contact Card</h3>
            <p> name={user.name} phone={user.phone} </p>
        </div>
    );
}
export default Practical2_4;