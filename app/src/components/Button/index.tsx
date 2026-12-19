import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import './style.css'

type SharedProps = {
  children: ReactNode
  variant?: 'primary' | 'secondary'
  className?: string
}

type ButtonProps = SharedProps & (
  | ({ to: string } & { onClick?: () => void })
  | ({ to?: never } & ButtonHTMLAttributes<HTMLButtonElement>)
)

export default function Button({ children, variant = 'primary', className = '', ...props }: ButtonProps) {
  const classes = 'hobbyo-button hobbyo-button--' + variant + (className ? ' ' + className : '')

  if (props.to !== undefined) {
    return <Link className={classes} to={props.to} onClick={props.onClick}>{children}</Link>
  }

  const { to: _to, ...buttonProps } = props
  return <button className={classes} type="button" {...buttonProps}>{children}</button>
}
