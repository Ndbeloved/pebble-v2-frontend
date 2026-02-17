import React, { useEffect, useRef } from 'react'

const Terminal = () => {
  const terminalBodyRef = useRef(null)

  const terminalLines = [
    { type: 'text', content: '<span style="color: #4EC9B0;">$</span> <span style="color: #DCDCAA;">pebble</span> mydata.db', delay: 0 },
    { type: 'text', content: '<span style="color: var(--text-dim);">Pebble v1.0.0 - SQLite Database</span>', delay: 800 },
    { type: 'text', content: '<span style="color: var(--text-dim);">Type ".help" for usage hints.</span>', delay: 1200 },
    { type: 'text', content: '', delay: 1400 },
    { 
      type: 'multiline', 
      lines: [
        '<span class="prompt">pebble></span> <span class="sql-keyword">CREATE TABLE</span> users (',
        '<span class="prompt">    ...></span>   id <span class="sql-type">INTEGER</span> <span class="sql-keyword">PRIMARY KEY</span>,',
        '<span class="prompt">    ...></span>   name <span class="sql-type">TEXT</span> <span class="sql-keyword">NOT NULL</span>,',
        '<span class="prompt">    ...></span>   email <span class="sql-type">TEXT</span> <span class="sql-keyword">UNIQUE</span>',
        '<span class="prompt">    ...></span> );'
      ],
      delay: 1600,
      speed: 150
    },
    { type: 'text', content: '', delay: 500 },
    { 
      type: 'multiline', 
      lines: [
        '<span class="prompt">pebble></span> <span class="sql-keyword">INSERT INTO</span> users <span class="sql-keyword">VALUES</span>',
        '<span class="prompt">    ...></span>   (<span class="sql-number">1</span>, <span class="sql-string">\'Alice Johnson\'</span>, <span class="sql-string">\'alice@example.com\'</span>),',
        '<span class="prompt">    ...></span>   (<span class="sql-number">2</span>, <span class="sql-string">\'Bob Smith\'</span>, <span class="sql-string">\'bob@example.com\'</span>);'
      ],
      delay: 500,
      speed: 150
    },
    { type: 'text', content: '<span class="sql-comment">-- Inserted 2 rows</span>', delay: 500 },
    { type: 'pause', delay: 2000 }
  ]

  useEffect(() => {
    const typeTerminal = () => {
      const terminalBody = terminalBodyRef.current
      if (!terminalBody) return

      let currentDelay = 0

      terminalLines.forEach((item) => {
        if (item.type === 'multiline') {
          item.lines.forEach((line) => {
            setTimeout(() => {
              const lineDiv = document.createElement('div')
              lineDiv.className = 'terminal-line'
              lineDiv.innerHTML = line
              terminalBody.appendChild(lineDiv)
              setTimeout(() => lineDiv.classList.add('visible'), 50)
            }, currentDelay)
            currentDelay += item.speed || 100
          })
          currentDelay += item.delay
        } else if (item.type === 'pause') {
          currentDelay += item.delay
          setTimeout(() => {
            // Clear command
            const clearLine = document.createElement('div')
            clearLine.className = 'terminal-line'
            clearLine.innerHTML = '<span class="prompt">pebble></span> clear'
            terminalBody.appendChild(clearLine)
            setTimeout(() => clearLine.classList.add('visible'), 50)
            
            // Clear terminal and restart
            setTimeout(() => {
              terminalBody.innerHTML = ''
              typeTerminal()
            }, 800)
          }, currentDelay)
        } else {
          setTimeout(() => {
            const lineDiv = document.createElement('div')
            lineDiv.className = 'terminal-line'
            lineDiv.innerHTML = item.content
            terminalBody.appendChild(lineDiv)
            setTimeout(() => lineDiv.classList.add('visible'), 50)
          }, currentDelay)
          currentDelay += item.delay
        }
      })
    }

    const timer = setTimeout(typeTerminal, 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="terminal-section">
      <div className="terminal-wrapper">
        <div className="terminal">
          <div className="terminal-header">
            <div className="terminal-dot"></div>
            <div className="terminal-dot"></div>
            <div className="terminal-dot"></div>
            <span className="terminal-title">terminal — pebble</span>
          </div>
          <div className="terminal-body" ref={terminalBodyRef}>
            {/* Content will be dynamically generated */}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Terminal