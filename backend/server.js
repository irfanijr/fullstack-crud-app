const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let items = [
  {
    id: 1,
    title: "Belajar React Hooks",
    description: "Memahami useState dan useEffect",
  },
  {
    id: 2,
    title: "Membuat REST API",
    description: "Implementasi CRUD dengan Express",
  },
];

app.get("/api/items", (req, res) => {
  try {
    res.status(200).json({ status: "success", data: items });
  } catch (error) {
    res
      .status(500)
      .json({ status: "error", message: "Terjadi kesalahan pada server" });
  }
});

app.post("/api/items", (req, res) => {
  try {
    const { title, description } = req.body;
    if (!title || !description) {
      return res.status(400).json({
        status: "error",
        message: "Title dan description wajib diisi",
      });
    }

    const newItem = {
      id: Date.now(),
      title,
      description,
    };
    items.push(newItem);
    res.status(201).json({ status: "success", data: newItem });
  } catch (error) {
    res
      .status(500)
      .json({ status: "error", message: "Gagal menambahkan data" });
  }
});

app.put("/api/items/:id", (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { title, description } = req.body;
    const index = items.findIndex((item) => item.id === id);

    if (index === -1) {
      return res
        .status(404)
        .json({ status: "error", message: "Data tidak ditemukan" });
    }
    if (!title || !description) {
      return res.status(400).json({
        status: "error",
        message: "Title dan description wajib diisi",
      });
    }

    items[index] = { ...items[index], title, description };
    res.status(200).json({ status: "success", data: items[index] });
  } catch (error) {
    res
      .status(500)
      .json({ status: "error", message: "Gagal memperbarui data" });
  }
});

app.delete("/api/items/:id", (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const index = items.findIndex((item) => item.id === id);

    if (index === -1) {
      return res
        .status(404)
        .json({ status: "error", message: "Data tidak ditemukan" });
    }

    items = items.filter((item) => item.id !== id);
    res
      .status(200)
      .json({ status: "success", message: "Data berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ status: "error", message: "Gagal menghapus data" });
  }
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
