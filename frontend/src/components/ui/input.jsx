export default function Input({ 
  label, 
  type = "text", 
  placeholder, 
  value, 
  onChange, 
  required = false, 
  className = "" 
}) {
  return (
    <div className="input-group">
      {label && <label className="input-label">{label}</label>}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        className={`input-field ${className}`}
      />
    </div>
  );
}
