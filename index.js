const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

/* =========================
   DATOS DE EJEMPLO
========================= */

let usuarios = [
  { id: 1, nombre: 'Teo', rol: 'Cloud Engineer' },
  { id: 2, nombre: 'Ana', rol: 'Developer' },
];

let productos = [
  { id: 1, nombre: 'PC', precio: 2000 },
  { id: 2, nombre: 'Laptop', precio: 3000 },
];

/* =========================
   RUTAS USUARIOS
========================= */

// GET - Todos los usuarios
app.get('/usuarios', (req, res) => {
  res.json({ success: true, data: usuarios });
});

// GET - Usuario por ID
app.get('/usuarios/:id', (req, res) => {
  const usuario = usuarios.find(u => u.id === parseInt(req.params.id));
  if (!usuario)
    return res.status(404).json({ success: false, message: 'Usuario no encontrado' });

  res.json({ success: true, data: usuario });
});

// POST - Crear usuario
app.post('/usuarios', (req, res) => {
  const { nombre, rol } = req.body;

  if (!nombre || !rol)
    return res.status(400).json({ success: false, message: 'Nombre y rol son obligatorios' });

  const nuevo = { id: usuarios.length + 1, nombre, rol };
  usuarios.push(nuevo);

  res.status(201).json({ success: true, data: nuevo });
});

// PUT - Actualizar usuario
app.put('/usuarios/:id', (req, res) => {
  const usuario = usuarios.find(u => u.id === parseInt(req.params.id));
  if (!usuario)
    return res.status(404).json({ success: false, message: 'Usuario no encontrado' });

  const { nombre, rol } = req.body;

  if (nombre) usuario.nombre = nombre;
  if (rol) usuario.rol = rol;

  res.json({ success: true, data: usuario });
});

// DELETE - Eliminar usuario
app.delete('/usuarios/:id', (req, res) => {
  const index = usuarios.findIndex(u => u.id === parseInt(req.params.id));
  if (index === -1)
    return res.status(404).json({ success: false, message: 'Usuario no encontrado' });

  const eliminado = usuarios.splice(index, 1);

  res.json({ success: true, data: eliminado });
});

/* =========================
   RUTAS PRODUCTOS
========================= */

// GET - Todos los productos
app.get('/productos', (req, res) => {
  res.json({ success: true, data: productos });
});

// GET - Producto por ID
app.get('/productos/:id', (req, res) => {
  const producto = productos.find(p => p.id === parseInt(req.params.id));
  if (!producto)
    return res.status(404).json({ success: false, message: 'Producto no encontrado' });

  res.json({ success: true, data: producto });
});

// POST - Crear producto
app.post('/productos', (req, res) => {
  const { nombre, precio } = req.body;

  if (!nombre || !precio)
    return res.status(400).json({ success: false, message: 'Nombre y precio son obligatorios' });

  const nuevo = { id: productos.length + 1, nombre, precio };
  productos.push(nuevo);

  res.status(201).json({ success: true, data: nuevo });
});

// PUT - Actualizar producto
app.put('/productos/:id', (req, res) => {
  const producto = productos.find(p => p.id === parseInt(req.params.id));
  if (!producto)
    return res.status(404).json({ success: false, message: 'Producto no encontrado' });

  const { nombre, precio } = req.body;

  if (nombre) producto.nombre = nombre;
  if (precio) producto.precio = precio;

  res.json({ success: true, data: producto });
});

// DELETE - Eliminar producto
app.delete('/productos/:id', (req, res) => {
  const index = productos.findIndex(p => p.id === parseInt(req.params.id));
  if (index === -1)
    return res.status(404).json({ success: false, message: 'Producto no encontrado' });

  const eliminado = productos.splice(index, 1);

  res.json({ success: true, data: eliminado });
});

/* =========================
   RUTA NO ENCONTRADA
========================= */

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Ruta no encontrada' });
});

/* =========================
   INICIAR SERVIDOR
========================= */

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});