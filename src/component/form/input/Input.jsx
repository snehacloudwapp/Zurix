import React from "react";

const InputField = ({
    label,
    id,
    type = "text",
    placeholder,
    required = false,
    autoFocus = false,
    value,
    onChange,
    variant = "",
    flex
}) => {
    return (
        <div className="form-group" style={{ "flex": flex }}>
            {label && (
                <label htmlFor={id} className="form-label">
                    {label}
                </label>
            )}
            <input
                id={id}
                type={type}
                className={`form-input ${variant}`}
                placeholder={placeholder}
                required={required}
                autoFocus={autoFocus}
                value={value}
                onChange={onChange}
            />
        </div>
    );
};

export default InputField;
