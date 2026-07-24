export default function Button({
    children,
    type = "button",
    onClick,
    disabled = false,
    className = "",
    fullWidth = true
}) {

    return (

        <button
            className={`button ${fullWidth ? "button-full" : ""} ${className}`}
            type={type}
            onClick={onClick}
            disabled={disabled}
        >

            {children}

        </button>

    );

}