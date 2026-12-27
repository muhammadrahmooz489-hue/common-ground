// Reusable button: label and click action come from props
const Button = ({ label, onClick }) => <button onClick={onClick}>{label}</button>;

export default Button;
