import React from 'react'
import { IoFlashSharp } from 'react-icons/io5'

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-badge">
          <IoFlashSharp /> Built from scratch in Go
        </div>
        <h1>A Lightweight Database Engine <br />
          Built from First Principles</h1>
        <p className="subtitle">
          Pebble is a single-file embedded database engine written in pure Go.
          No CGO. No external dependencies. Full control over memory, pages,
          and storage internals.
        </p>
      </div>
    </section>
  )
}

export default Hero