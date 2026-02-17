import React from 'react'
import { HiDocumentText } from 'react-icons/hi'
import { IoChatbubbles } from 'react-icons/io5'
import { SiGo } from 'react-icons/si'
import { IoFlashSharp } from 'react-icons/io5'
import { FaLock } from 'react-icons/fa'
import { BiPackage } from 'react-icons/bi'

const Features = () => {
  const features = [
    {
      icon: <HiDocumentText />,
      title: 'Single File Database',
      description: 'Your entire database in one portable file. No server setup, no configuration hassle.'
    },
    {
      icon: <IoChatbubbles />,
      title: 'Full SQL Support',
      description: 'Standard SQL syntax with SELECT, INSERT, UPDATE, DELETE, JOINs, and transactions.'
    },
    {
      icon: <SiGo />,
      title: 'Pure Go Implementation',
      description: 'Built from scratch in Go with no CGO dependencies. Cross-compile to any platform.'
    },
    {
      icon: <IoFlashSharp />,
      title: 'Blazing Fast',
      description: 'Optimized query execution and indexing for maximum throughput with minimal overhead.'
    },
    {
      icon: <FaLock />,
      title: 'ACID Transactions',
      description: 'Full transaction support with atomicity, consistency, isolation, and durability guarantees.'
    },
    {
      icon: <BiPackage />,
      title: 'Zero Dependencies',
      description: 'Single binary with everything included. Just download and run—no external libraries needed.'
    }
  ]

  return (
    <section id="features" className="features">
      <div className="container">
        <h2 className="section-title reveal">Built for Performance</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card reveal">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features