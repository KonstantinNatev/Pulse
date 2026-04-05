import styles from './button.module.scss';

interface ButtonProps {
  text: string;
  variant?: 'primary' | 'secondary';
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean
}

export const Button = ({ text, variant = 'primary', onClick, type = 'button', disabled }: ButtonProps) => {
  const buttonClass = variant === 'primary' ? styles.primary : styles.secondary;

  return (
    <button className={buttonClass} onClick={onClick} type={type} disabled={disabled}>
      {text}
    </button>
  );
};