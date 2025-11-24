const TextInput = ({value = '', onChange = () => {}, placeholder = "Enter : "}) => {
    return (
        <input value={value}
            onChange={onChange}
            placeholder = {placeholder}
             style={{
                width:"150px",
                height:"30px",
                borderRadius:"10px"
            }}
        />
    )
}
export default TextInput