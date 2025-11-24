<title>Develop a dashboard to show the account balance. Add Deposit and Withdraw
buttons to update the balance using useState. If balance less ₹500, show “Low Balance
Alert!”.</title>

import {useState} from "react"
const Practical2_16 = () => {
    const [balance, setBalance] = useState(0)
    const [amount, setAmount] = useState(0)

    const handleAmount = (event) => {
        setAmount(parseFloat(event.target.value))
    }

    const handleDeposite = () => {
        setBalance(balance + amount)
        setAmount(0)
    }
    const handleWithdraw = () => {
        if (balance >=amount) {
            setBalance(balance - amount)
            setAmount(0)
        } else {
            alert("Insufficient Balance")
        }
    }

    let alertMsg = null;
    if (balance < 500) {
        alertMsg = <p>"Low Balance Alert!" </p>
    }
    return (
        <div>
            <h2> Balance : {balance}</h2>

            <input type="number" placeholder="Enter Amount" value={amount} onChange={handleAmount}/>
            <button onClick={handleDeposite}>Deposite</button>
            <button onClick={handleWithdraw}>Withdraw</button>

            {alertMsg}
        </div>
    )
}
export default Practical2_16