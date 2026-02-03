import styles from "./Input.module.css";

const Input = ({ label, type = "text", value, onChange, name, required }) => {
  return (
    <div className={styles.inputGroup}>
      <input
        type={type}
        className={styles.input}
        placeholder=" "
        value={value}
        onChange={onChange}
        name={name}
        required={required}
      />
      <label className={styles.label}>{label}</label>
    </div>
  );
};

export default Input;
