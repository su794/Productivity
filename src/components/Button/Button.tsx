import type { ButtonProps } from '../../types/button';

export default function Button({ text, onClick, className, type, disabled = false }: ButtonProps) {
  return (
    <button 
      className={className} 
      onClick={onClick} 
      disabled={disabled ? true : false}
      type={type}
    >
      {text}
    </button>
  )
}
