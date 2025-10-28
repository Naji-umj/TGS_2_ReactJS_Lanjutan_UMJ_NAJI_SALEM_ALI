import React from 'react'
import { NavLink, Route, Routes, Navigate } from 'react-router-dom'
import Genre from './components/Genre.jsx'
import Author from './components/Author.jsx'

export default function App () {
  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="m-0">Admin ReactJS Lanjutan</h4>
        <nav className="d-flex gap-3">
          <NavLink className="nav-link px-0" to="/genre">Genre</NavLink>
          <NavLink className="nav-link px-0" to="/penulis">Penulis</NavLink>
        </nav>
      </div>

      <Routes>
        <Route path="/" element={<Navigate to="/genre" replace />} />
        <Route path="/genre" element={<Genre />} />
        <Route path="/penulis" element={<Author />} />
        <Route path="*" element={<div>Not Found</div>} />
      </Routes>

      <p className="text-center text-muted mt-4 small">
        Dibuat untuk tugas: Read & Create (+Update & Delete di UI) — Genre & Penulis.
      </p>
    </div>
  )
}