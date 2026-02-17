import React from 'react'
import { FaGithub } from 'react-icons/fa'

const Header = () => {
  return (
    <header>
      <div className="container">
        <nav>
          <a href="#" className="logo">
            <div className="logo-icon">P</div>
            Pebble
          </a>
          <ul>
            <li><a href="#features">Features</a></li>
            <li><a href="#download">Download</a></li>
            <li><a href="#docs">Docs</a></li>
            <li>
              <a href="https://github.com/Ndbeloved/pebbledb-v2" target="_blank" rel="noopener noreferrer">
                <FaGithub style={{ fontSize: '1.2rem', verticalAlign: 'middle' }} />
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header