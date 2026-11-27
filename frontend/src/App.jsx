import { useState, useEffect } from "react";

const API_URL = "http://localhost:5000/api/items";

export default function App() {
  const [items, setItems] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchItems = async () => {
    setLoading(true);
    try {
      const response = await fetch(API_URL);
      const result = await response.json();
      if (!response.ok) throw new Error(result.message);
      setItems(result.data);
      setError("");
    } catch (err) {
      setError(err.message || "Gagal mengambil data dari server");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      setError("Judul dan deskripsi tidak boleh kosong!");
      return;
    }

    const method = editId ? "PUT" : "POST";
    const url = editId ? `${API_URL}/${editId}` : API_URL;

    try {
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message);

      setTitle("");
      setDescription("");
      setEditId(null);
      setError("");
      fetchItems();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message);
      fetchItems();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (item) => {
    setEditId(item.id);
    setTitle(item.title);
    setDescription(item.description);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>Aplikasi Manajemen Tugas</h1>

      {error && <div style={styles.errorBox}>{error}</div>}

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          placeholder="Judul Tugas..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={styles.input}
        />
        <input
          type="text"
          placeholder="Deskripsi singkat..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={styles.input}
        />
        <div style={styles.buttonGroup}>
          <button type="submit" style={styles.btnPrimary}>
            {editId ? "Simpan Perubahan" : "Tambah Data"}
          </button>
          {editId && (
            <button
              type="button"
              onClick={() => {
                setEditId(null);
                setTitle("");
                setDescription("");
              }}
              style={styles.btnSecondary}
            >
              Batal
            </button>
          )}
        </div>
      </form>

      {loading ? (
        <p>Memuat data...</p>
      ) : (
        <div style={styles.list}>
          {items.length === 0 ? (
            <p style={{ textAlign: "center", color: "#666" }}>
              Belum ada data.
            </p>
          ) : (
            items.map((item) => (
              <div key={item.id} style={styles.card}>
                <div>
                  <h3 style={{ margin: "0 0 5px 0" }}>{item.title}</h3>
                  <p style={{ margin: 0, color: "#555" }}>{item.description}</p>
                </div>
                <div style={styles.cardActions}>
                  <button
                    onClick={() => handleEdit(item)}
                    style={styles.btnEdit}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    style={styles.btnDelete}
                  >
                    Hapus
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "600px",
    margin: "40px auto",
    padding: "0 20px",
    fontFamily: "sans-serif",
  },
  header: { textAlign: "center", color: "#333" },
  errorBox: {
    backgroundColor: "#fee2e2",
    color: "#b91c1c",
    padding: "10px",
    borderRadius: "6px",
    marginBottom: "15px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginBottom: "30px",
    backgroundColor: "#f9fafb",
    padding: "20px",
    borderRadius: "8px",
    border: "1px solid #e5e7eb",
  },
  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #d1d5db",
    fontSize: "16px",
  },
  buttonGroup: { display: "flex", gap: "10px" },
  btnPrimary: {
    flex: 1,
    padding: "10px",
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  btnSecondary: {
    padding: "10px 15px",
    backgroundColor: "#6b7280",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  list: { display: "flex", flexDirection: "column", gap: "12px" },
  card: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px",
    border: "1px solid #e5e7eb",
    borderRadius: "8px",
    backgroundColor: "white",
    boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
  },
  cardActions: { display: "flex", gap: "8px" },
  btnEdit: {
    padding: "6px 12px",
    backgroundColor: "#f59e0b",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  btnDelete: {
    padding: "6px 12px",
    backgroundColor: "#ef4444",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
};
