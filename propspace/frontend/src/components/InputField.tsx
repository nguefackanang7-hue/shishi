import React from 'react';

interface InputFieldProps {
    label: string;
    type?: string;
    name: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
    placeholder?: string;
    error?: string;
    required?: boolean;
    disabled?: boolean;
    textarea?: boolean;
    selectOptions?: { value: string; label: string }[];
}

const InputField: React.FC<InputFieldProps> = ({
    label,
    type = 'text',
    name,
    value,
    onChange,
    placeholder,
    error,
    required = false,
    disabled = false,
    textarea = false,
    selectOptions
}) => {
    return (
        <div className="form-group">
            <label className="form-label" htmlFor={name}>
                {label} {required && <span style={{ color: 'var(--color-danger)' }}>*</span>}
            </label>
            {selectOptions ? (
                <select
                    id={name}
                    name={name}
                    value={value}
                    onChange={onChange}
                    className={`form-select ${error ? 'form-input-error' : ''}`}
                    disabled={disabled}
                    required={required}
                >
                    <option value="">{placeholder || 'Select an option'}</option>
                    {selectOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                            {opt.label}
                        </option>
                    ))}
                </select>
            ) : textarea ? (
                <textarea
                    id={name}
                    name={name}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    className={`form-input ${error ? 'form-input-error' : ''}`}
                    disabled={disabled}
                    required={required}
                    rows={4}
                />
            ) : (
                <input
                    id={name}
                    type={type}
                    name={name}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    className={`form-input ${error ? 'form-input-error' : ''}`}
                    disabled={disabled}
                    required={required}
                />
            )}
            {error && <p className="form-error-text">{error}</p>}
        </div>
    );
};

export default InputField;
