import {Link} from 'react-router-dom'
import './index.css'

const Header = props => {
  const {handleLogout} = props
  return (
    <ul className="header-main-container">
      <li>
        {' '}
        <Link to="/">
          <img
            className="website-logo"
            alt="website logo"
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
          />
        </Link>
      </li>

      <li className="link-container">
        <Link to="/" className="link">
          Home
        </Link>
        <Link to="/jobs" className="link">
          Jobs
        </Link>
      </li>
      <li>
        <button type="button" onClick={handleLogout} className="logout-button">
          Logout
        </button>
      </li>
    </ul>
  )
}

export default Header
