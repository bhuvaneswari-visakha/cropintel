function Button({ children, type = 'button', onClick, disabled = false }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="reusable-button"
    >
      {children}
    </button>
  );
}

export default Button;