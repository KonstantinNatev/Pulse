import styles from './Button.module.scss';

interface ButtonProps {
  text: string;
  variant?: 'primary' | 'secondary';
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  classes?: string;
}

export const Button = ({
  text,
  variant = 'primary',
  onClick,
  type = 'button',
  disabled,
  classes,
}: ButtonProps) => {
  const buttonClass = variant === 'primary' ? styles.primary : styles.secondary;

  return (
    <button
      className={`${buttonClass} ${classes}`}
      onClick={onClick}
      type={type}
      disabled={disabled}
    >
      {text}
    </button>
  );
};
