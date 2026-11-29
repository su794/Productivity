import type { ButtonProps } from '../../types/button';

export default function Button({ text, onClick, className, disabled = false }: ButtonProps) {
  return (
    <button className={className} onClick={onClick} disabled={disabled ? true : false}>{text}</button>
  )
}
