function InputField({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  name,
  required = false,
  maxLength,
  minLength,
  autoComplete,
  inputMode
}) {
  return (
    <div className="input-field">
      <label htmlFor={name}>{label}</label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        maxLength={maxLength}
        minLength={minLength}
        autoComplete={autoComplete}
        inputMode={inputMode}
      />
    </div>
  );
}

export default InputField;