import React, { useEffect, useState } from "react";
import { api, toArray, getNama, getId } from "../api";

export default function Author() {
  const [authors, setAuthors] = useState([]);
  const [nama, setNama] = useState("");
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");

  const fetchData = async () => {
    try {
      const res = await api.get("/authors");
      setAuthors(toArray(res));
    } catch (err) {
      setError("Gagal memuat data penulis. Periksa koneksi atau endpoint /authors.");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await api.put(/authors/${editId}, { name: nama });
        alert("Berhasil memperbarui penulis!");
      } else {
        await api.post("/authors", { name: nama });
        alert("Berhasil menambah penulis!");
      }
      setNama("");
      setEditId(null);
      fetchData();
    } catch (err) {
      alert("Public API read-only, simulasi Update saja di UI.");
      setNama("");
      setEditId(null);
    }
  };

  const handleEdit = (a) => {
    setNama(getNama(a));
    setEditId(getId(a));
  };

  const handleDelete = async (id) => {
    if (window.confirm("Yakin ingin menghapus penulis ini?")) {
      try {
        await api.delete(/authors/${id});
        alert("Berhasil menghapus penulis!");
        fetchData();
      } catch (err) {
        alert("Public API read-only, simulasi delete di UI saja.");
        setAuthors(authors.filter((a) => getId(a) !== id));
      }
    }
  };

  return (
    <div>
      <h4>Manajemen Penulis</h4>
      {error && <div className="alert alert-danger">{error}</div>}
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nama Penulis</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {authors.length ? (
            authors.map((a) => (
              <tr key={getId(a)}>
                <td>{getId(a)}</td>
                <td>{getNama(a)}</td>
                <td>
                  <button className="btn btn-sm btn-warning me-2" onClick={() => handleEdit(a)}>
                    Edit
                  </button>
                  <button className="btn btn-sm btn-danger" onClick={() => handleDelete(getId(a))}>
                    Hapus
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3" className="text-center">
                Belum ada data
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <h5>{editId ? "Edit Penulis" : "Tambah Penulis"}</h5>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          className="form-control mb-2"
          placeholder="contoh: J.K. Rowling"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          required
        />
        <button className="btn btn-primary" type="submit">
          {editId ? "Update" : "Tambah"}
        </button>
      </form>
    </div>
  );
}