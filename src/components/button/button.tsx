import React from 'react'

interface ButtonProps{
    title: string;
    className?: string;
}

const Button: React.FC<ButtonProps> = ({title, className}) => {
  return (
    <div>
      <button className={className}>{title}</button>
    </div>
  )
}

export default Button
