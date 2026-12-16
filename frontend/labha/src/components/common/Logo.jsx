import { Link } from 'react-router-dom'
import logo from '../../assets/logo.png'

// The one place the LABHA logo is used. Change `className` to resize it.
export default function Logo({ className = 'h-9', to = '/' }) {
  return (
    <Link to={to} aria-label="LABHA home">
      <img src={logo} alt="LABHA" className={`${className} w-auto`} />
    </Link>
  )
}
