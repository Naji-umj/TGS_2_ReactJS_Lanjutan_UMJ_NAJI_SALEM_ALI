import React, { useEffect, useState } from "react";
import { api, toArray, getNama, getId } from "../api";

export default function Genre() {
  const [genres, setGenres] = useState([]);
  const [nama, setNama] = useState("");
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");

  const fetchData = async () => {
    try {
      const res = await api.get("/genres");
      setGenres(toArray(res));
    } catch (err) {
      setError("Gagal memuat data genre. Periksa koneksi atau endpoint /genres.");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await api.put(/genres/${editId}, { name: nama });
        alert("Berhasil memperbarui genre!");
      } else {
        await api.post("/genres", { name: nama });
        alert("Berhasil menambah genre!");
      }
      setNama("");
      setEditId(null);
      fetchData();
    } catch (err) {
      alert("Public API read-only, perubahan tidak disimpan ke server.");
      setNama("");
      setEditId(null);
    }
  };

  const handleEdit = (g) => {
    setNama(getNama(g));
    setEditId(getId(g));
  };

  const handleDelete = async (id) => {
    if (window.confirm("Yakin ingin menghapus genre ini?")) {
      try {
        await api.delete(/genres/${id});
        alert("Berhasil menghapus genre!");
        fetchData();
      } catch (err) {
        alert("Public API read-only, simulasi delete di UI saja.");
        setGenres(genres.filter((g) => getId(g) !== id));
      }
    }
  };

  return (
    <div>
      <h4>Manajemen Genre</h4>
      {error && <div className="alert alert-danger">{error}</div>}
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nama Genre</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {genres.length ? (
            genres.map((g) => (
              <tr key={getId(g)}>
                <td>{getId(g)}</td>
                <td>{getNama(g)}</td>
                <td>
                  <button className="btn btn-sm btn-warning me-2" onClick={() => handleEdit(g)}>
                    Edit
                  </button>
                  <button className="btn btn-sm btn-danger" onClick={() => handleDelete(getId(g))}>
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

      <h5>{editId ? "Edit Genre" : "Tambah Genre"}</h5>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          className="form-control mb-2"
          placeholder="contoh: Horror"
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