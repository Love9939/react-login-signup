const InputField = ({
  type,
  name,
  placeholder,
  value,
  onChange,
  error,
  showPasswordToggle = false,
  onTogglePassword,
  showPassword = false,
}) => {
  return (
    <div className="mb-6 relative">
      <input
        type={showPasswordToggle && showPassword ? "text" : type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`w-full px-0 py-2 bg-transparent border-0 border-b-2 text-gray-700 placeholder-gray-400 focus:outline-none focus:border-teal-600 ${
          error ? "border-red-500" : "border-gray-300"
        } text-sm`}
        // Add these attributes to prevent auto-capitalization
        autoComplete="off"
        autoCapitalize="off"
        spellCheck="false"
      />
      {showPasswordToggle && (
        <button
          type="button"
          onClick={onTogglePassword}
          className="absolute right-0 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
        >
          👁️
        </button>
      )}
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
};

export default InputField;
