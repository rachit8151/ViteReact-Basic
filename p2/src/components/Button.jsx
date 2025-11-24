const Button = ({ title = 'Button', onClick = () => {}, disable = false, color = 'black' }) => {
    return (
        <button
            onClick={onClick}
            style={{ backgroundColor: color, borderRadius: "10px" }}
            disabled={disable}
        >
            {title}
        </button>
    );
};
export default Button;