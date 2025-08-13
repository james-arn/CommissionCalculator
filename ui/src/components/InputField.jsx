const InputField = ({ label, name, type = "number", step, testId, formData, handleInputChange, styles }) => (
    <div style={styles.inputGroup}>
      <label htmlFor={name} style={styles.label}>{label}</label>
      <input
        data-testid={testId}
        name={name}
        type={type}
        step={step}
        value={formData[name]}
        onChange={handleInputChange}
        required
        style={styles.input}
      />
    </div>
  );

  export default InputField;