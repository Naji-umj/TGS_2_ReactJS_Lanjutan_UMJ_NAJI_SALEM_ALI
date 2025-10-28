import React, { useEffect, useState } from 'react'
import { api, getId, getNama, toArray } from '../api'

export default function Genre () {
  const [list, setList] = useState([])
  const [nama, setNama] = useState('')
  const [editId, setEditId] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchData = async () => {
    try {
      setLoading(true)
      setError(null)
      const res = await api.get('/genres')
      setList(toArray(res))
    } catch (e) {
      setError('Gagal memuat data genre. Periksa koneksi atau endpoint /genres.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchData() }, [])

  const resetForm = () => {
    setNama('')
    setEditId(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!nama.trim()) return alert('Nama genre tidak boleh kosong.')

    try {
      setLoading(true)
      setError(null)

      if (editId) {
        await api.put(`/genres/${editId}`, { name: nama })
        alert('Berhasil memperbarui genre!')
      } else {
        await api.post('/genres', { name: nama })
        alert('Berhasil menambah genre!')
      }

      resetForm()
      await fetchData()
    } catch (e) {
      setError(
        editId
          ? 'Gagal memperbarui genre. (Kemungkinan PUT /genres/:id tidak tersedia di Public API)'
          : 'Gagal menambah genre. (Kemungkinan POST /genres tidak tersedia di Public API)'
      )
    } finally {
      setLoading(false)
    }
  }

  const onEdit = (item) => {
    setEditId(getId(item))
    setNama(getNama(item))
  }

  const onDelete = async (id) => {
    if (!window.confirm('Yakin ingin menghapus genre ini?')) return
    try {
      setLoading(true)
      setError(null)
      await api.delete(`/genres/${id}`)
      alert('Berhasil menghapus genre!')
      await fetchData()
    } catch (e) {
      setError('Gagal menghapus genre. (Kemungkinan DELETE /genres/:id tidak tersedia di Public API)')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="row g-4">
      <div className="col-lg-7">
        <div className="card">
          <div className="card-body">
            <h5 className="card-title mb-3">Manajemen Genre</h5>
            {loading && <div className="alert alert-info">Memuat...</div>}
            {error && <div className="alert alert-danger">{error}</div>}

            <div className="table-responsive">
              <table className="table table-striped align-middle">
                <thead>
                  <tr>
                    <th style={{width:'80px'}}>ID</th>
                    <th>Nama Genre</th>
                    <th style={{width:'170px'}}>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {list.length === 0 && !loading && (
                    <tr><td colSpan="3" className="text-center text-muted">Belum ada data</td></tr>
                  )}
                  {list.map((it) => {
                    const id = getId(it)
                    return (
                      <tr key={id ?? Math.random()}>
                        <td>{id}</td>
                        <td>{getNama(it)}</td>
                        <td>
                          <button className="btn btn-sm btn-outline-primary me-2" onClick={() => onEdit(it)}>Edit</button>
                          <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(id)}>Delete</button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

          </div>
        </div>
      </div>

      <div className="col-lg-5">
        <div className="card">
          <div className="card-body">
            <h6 className="card-title mb-3">{editId ? 'Update Genre' : 'Tambah Genre'}</h6>
            <form onSubmit={handleSubmit} className="row gy-3">
              <div className="col-12">
                <label className="form-label">Nama Genre</label>
                <input
                  className="form-control"
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  placeholder="contoh: Horror"
                />
              </div>
              <div className="col-12 d-flex gap-2">
                <button className="btn btn-primary" disabled={loading}>
                  {editId ? 'Update' : 'Tambah'}
                </button>
                {editId && (
                  <button type="button" className="btn btn-secondary" onClick={resetForm}>Batal</button>
                )}
              </div>
            </form>
            <p className="small text-muted mt-3">
              Endpoint: GET /genres, POST /genres, PUT /genres/:id, DELETE /genres/:id
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
