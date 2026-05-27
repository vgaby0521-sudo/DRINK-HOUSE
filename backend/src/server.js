const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));

app.use(express.json());

let productos = [
  { id: 1, nombre: 'Whisky Escocés 12 Años', descripcion: 'Whisky de malta con notas de vainilla y roble', precio: 120000, stock: 15, categoria: 'Whisky' },
  { id: 2, nombre: 'Vodka Premium', descripcion: 'Vodka triple destilada de origen ruso', precio: 85000, stock: 25, categoria: 'Vodka' },
  { id: 3, nombre: 'Ron Dorado 7 Años', descripcion: 'Ron caribeño con aroma de frutas tropicales', precio: 95000, stock: 20, categoria: 'Ron' },
  { id: 4, nombre: 'Tequila Reposado', descripcion: 'Tequila 100% agave reposado 6 meses', precio: 110000, stock: 18, categoria: 'Tequila' },
  { id: 5, nombre: 'Ginebra Artesanal', descripcion: 'Ginebra con botánicos naturales y cítricos', precio: 105000, stock: 22, categoria: 'Ginebra' }
];

let desarrolladores = [
  { id: 1, nombre: 'Ana Gabriela Varón Piñeros', rol: 'Frontend Developer', celular: '3001234567', email: 'ana@drinkhouse.com', foto: '' },
  { id: 2, nombre: 'Valentina Martínez Herrera', rol: 'UI Designer', celular: '3002345678', email: 'valentina@drinkhouse.com', foto: '' },
  { id: 3, nombre: 'Osnaider Narváez Ariza', rol: 'Backend Developer', celular: '3003456789', email: 'osnaider@drinkhouse.com', foto: '' },
  { id: 4, nombre: 'Juan David Perez', rol: 'Full Stack Developer', celular: '3004567890', email: 'juan@drinkhouse.com', foto: '' },
  { id: 5, nombre: 'Brandon Corredor', rol: 'Project Developer', celular: '3005678901', email: 'brandon@drinkhouse.com', foto: '' }
];

let pqr = [];
let pedidos = [];
let usuarios = [
  { id: 1, nombre: 'Cliente Demo', email: 'demo@drinkhouse.com', password: 'demo123', rol: 'cliente' },
  { id: 2, nombre: 'Admin DRINK HOUSE', email: 'admin@drinkhouse.com', password: 'admin123', rol: 'admin' },
  { id: 3, nombre: 'Trabajador Demo', email: 'trabajador@drinkhouse.com', password: 'trab123', rol: 'trabajador' }
];

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Servidor funcionando correctamente' });
});

// CRUD Productos
app.get('/api/productos', (req, res) => {
  res.json(productos);
});

app.get('/api/productos/:id', (req, res) => {
  const producto = productos.find(p => p.id === parseInt(req.params.id));
  if (!producto) return res.status(404).json({ error: 'Producto no encontrado' });
  res.json(producto);
});

app.post('/api/productos', (req, res) => {
  const nuevoProducto = {
    id: productos.length > 0 ? Math.max(...productos.map(p => p.id)) + 1 : 1,
    ...req.body
  };
  productos.push(nuevoProducto);
  res.status(201).json(nuevoProducto);
});

app.put('/api/productos/:id', (req, res) => {
  const index = productos.findIndex(p => p.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Producto no encontrado' });
  productos[index] = { ...productos[index], ...req.body };
  res.json(productos[index]);
});

app.delete('/api/productos/:id', (req, res) => {
  const index = productos.findIndex(p => p.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Producto no encontrado' });
  const eliminado = productos.splice(index, 1);
  res.json(eliminado[0]);
});

// CRUD Desarrolladores
app.get('/api/desarrolladores', (req, res) => {
  res.json(desarrolladores);
});

app.get('/api/desarrolladores/:id', (req, res) => {
  const dev = desarrolladores.find(d => d.id === parseInt(req.params.id));
  if (!dev) return res.status(404).json({ error: 'Desarrollador no encontrado' });
  res.json(dev);
});

app.post('/api/desarrolladores', (req, res) => {
  const nuevoDev = {
    id: desarrolladores.length > 0 ? Math.max(...desarrolladores.map(d => d.id)) + 1 : 1,
    ...req.body
  };
  desarrolladores.push(nuevoDev);
  res.status(201).json(nuevoDev);
});

app.put('/api/desarrolladores/:id', (req, res) => {
  const index = desarrolladores.findIndex(d => d.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Desarrollador no encontrado' });
  desarrolladores[index] = { ...desarrolladores[index], ...req.body };
  res.json(desarrolladores[index]);
});

app.delete('/api/desarrolladores/:id', (req, res) => {
  const index = desarrolladores.findIndex(d => d.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Desarrollador no encontrado' });
  const eliminado = desarrolladores.splice(index, 1);
  res.json(eliminado[0]);
});

// PQR
app.get('/api/pqr', (req, res) => {
  res.json(pqr);
});

app.post('/api/pqr', (req, res) => {
  const nuevoPqr = {
    id: pqr.length + 1,
    ...req.body,
    fecha: new Date().toISOString()
  };
  pqr.push(nuevoPqr);
  res.status(201).json(nuevoPqr);
});

// Pedidos
app.get('/api/pedidos', (req, res) => {
  res.json(pedidos);
});

app.post('/api/pedidos', (req, res) => {
  const nuevoPedido = {
    id: pedidos.length + 1,
    ...req.body,
    fecha: new Date().toISOString(),
    estado: 'pendiente'
  };
  pedidos.push(nuevoPedido);
  res.status(201).json(nuevoPedido);
});

// Autenticación de Usuarios
app.post('/api/auth/register', (req, res) => {
  const { nombre, email, password } = req.body;
  
  if (!nombre || !email || !password) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios' });
  }
  
  const usuarioExistente = usuarios.find(u => u.email === email);
  if (usuarioExistente) {
    return res.status(400).json({ error: 'El email ya está registrado' });
  }
  
  const nuevoUsuario = {
    id: usuarios.length + 1,
    nombre,
    email,
    password,
    rol: 'cliente'
  };
  
  usuarios.push(nuevoUsuario);
  res.status(201).json({
    message: 'Registro exitoso',
    usuario: { id: nuevoUsuario.id, nombre: nuevoUsuario.nombre, email: nuevoUsuario.email, rol: nuevoUsuario.rol }
  });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  if (!email || !password) {
    return res.status(400).json({ error: 'Email y contraseña son obligatorios' });
  }
  
  const usuario = usuarios.find(u => u.email === email && u.password === password);
  if (!usuario) {
    return res.status(401).json({ error: 'Credenciales inválidas' });
  }
  
  res.json({
    message: 'Login exitoso',
    usuario: { id: usuario.id, nombre: usuario.nombre, email: usuario.email, rol: usuario.rol }
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
