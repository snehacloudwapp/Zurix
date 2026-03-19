
const Button = (
    { label, variant, type, icon, disabled, onClick, }) => {
    return (
        <button
            type={type}
            className={variant}
            disabled={disabled}
            onClick={onClick}
        >
            {icon && <span className="btn-icon">{icon}</span>}
            {label}
        </button>
    );
};

export default Button;
