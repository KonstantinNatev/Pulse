import { useState, type ChangeEvent, type ElementType } from 'react';
import { Eye, EyeOff } from 'lucide-react';

import styles from './InputField.module.scss';

interface InputFieldProps {
  type: string;
  name: string;
  placeholder: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  icon?: ElementType;
  error?: string | boolean | null;
  classes?: string;
  disabled?: boolean;
}

export const InputField = ({
  type,
  name,
  placeholder,
  value,
  onChange,
  required,
  icon: Icon,
  error,
  classes,
  disabled,
}: InputFieldProps) => {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === 'password';
  const inputType = isPassword && showPassword ? 'text' : type;

  const hasErrorText = typeof error === 'string';
  const hasErrorStyle = !!error;

  return (
    <div className={`${styles.inputWrapper} ${classes || ''}`}>
      <div className={`${styles.inputContainer} ${hasErrorStyle ? styles.hasError : ''}`}>
        {Icon && <Icon className={styles.leftIcon} size={20} />}

        <input
          type={inputType}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          className={`${styles.inputField} ${disabled ? styles.disabled : ''} `}
          disabled={disabled}
        />

        {isPassword && (
          <button
            type="button"
            className={styles.eyeButton}
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        )}
      </div>

      {hasErrorText && <span className={styles.errorText}>*{error}</span>}
    </div>
  );
};
