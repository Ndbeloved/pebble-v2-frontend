import React, { useState } from 'react'
import { FaWindows, FaLinux, FaApple, FaDownload } from 'react-icons/fa'

const DownloadSection = () => {
  const [activeTab, setActiveTab] = useState('windows')

  const downloadFile = (platform) => {
    const downloads = {
      'linux': 'pebble-linux-amd64-v1.0.0.tar.gz',
      'windows': 'pebble-windows-amd64-v1.0.0.zip',
      'macos': 'pebble-darwin-universal-v1.0.0.tar.gz'
    }
    
    alert(`Downloading ${downloads[platform]}...\n\nIn production, this would download the actual binary.`)
  }

  const tabs = [
    { id: 'windows', icon: <FaWindows />, label: 'Windows' },
    { id: 'linux', icon: <FaLinux />, label: 'Linux' },
    { id: 'macos', icon: <FaApple />, label: 'macOS' }
  ]

  const content = {
    windows: {
      title: 'Windows x64',
      desc: 'Native support for Windows 10 and 11',
      file: 'pebble-windows-amd64-v1.0.0.zip',
      size: '~8.2 MB',
      arch: 'x64'
    },
    linux: {
      title: 'Linux x64',
      desc: 'Compatible with all major Linux distributions',
      file: 'pebble-linux-amd64-v1.0.0.tar.gz',
      size: '~7.8 MB',
      arch: 'x64'
    },
    macos: {
      title: 'macOS Universal',
      desc: 'Universal binary for Intel and Apple Silicon',
      file: 'pebble-darwin-universal-v1.0.0.tar.gz',
      size: '~15.4 MB',
      arch: 'Universal (Intel + ARM)'
    }
  }

  return (
    <section className="download-wrapper">
      <div className="container">
        <div id="download" className="download-section">
          <div className="tabs">
            {tabs.map(tab => (
              <button
                key={tab.id}
                className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>

          {Object.entries(content).map(([key, data]) => (
            <div
              key={key}
              className={`tab-content ${activeTab === key ? 'active' : ''}`}
            >
              <div className="download-info">
                <h3>{data.title}</h3>
                <p className="platform-desc">{data.desc}</p>
                <div className="file-details">
                  <div className="detail-item">
                    <span className="detail-label">File:</span>
                    <code>{data.file}</code>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Size:</span>
                    <span>{data.size}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Architecture:</span>
                    <span>{data.arch}</span>
                  </div>
                </div>
                <button 
                  className="download-btn" 
                  onClick={() => downloadFile(key)}
                >
                  <FaDownload />
                  Download for {data.title.split(' ')[0]}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default DownloadSection