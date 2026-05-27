const Database = require('better-sqlite3');
const path = require('path');

const initDB = () => {
  const dbPath = path.join(__dirname, 'drinkhouse.db');
  const db = new Database(dbPath);

  db.exec(`
    CREATE TABLE IF NOT EXISTS productos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      descripcion TEXT,
      precio REAL NOT NULL,
      stock INTEGER NOT NULL,
      categoria TEXT
    );

    CREATE TABLE IF NOT EXISTS desarrolladores (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      rol TEXT NOT NULL,
      celular TEXT,
      email TEXT,
      foto TEXT
    );

    CREATE TABLE IF NOT EXISTS pqr (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      tipo TEXT NOT NULL,
      nombre TEXT NOT NULL,
      email TEXT NOT NULL,
      mensaje TEXT NOT NULL,
      fecha DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS pedidos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      cliente TEXT NOT NULL,
      total REAL NOT NULL,
      estado TEXT DEFAULT 'pendiente',
      fecha DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  const insertProducto = db.prepare(`
    INSERT OR IGNORE INTO productos (nombre, descripcion, precio, stock, categoria)
    VALUES (?, ?, ?, ?, ?)
  `);

  const productos = [
    ['Whisky Escocés 12 Años', 'Whisky de malta con notas de vainilla y roble', 120000, 15, 'Whisky'],
    ['Vodka Premium', 'Vodka triple destilada de origen ruso', 85000, 25, 'Vodka'],
    ['Ron Dorado 7 Años', 'Ron caribeño con aroma de frutas tropicales', 95000, 20, 'Ron'],
    ['Tequila Reposado', 'Tequila 100% agave reposado 6 meses', 110000, 18, 'Tequila'],
    ['Ginebra Artesanal', 'Ginebra con botánicos naturales y cítricos', 105000, 22, 'Ginebra']
  ];

  productos.forEach(producto => insertProducto.run(...producto));

  const insertDesarrollador = db.prepare(`
    INSERT OR IGNORE INTO desarrolladores (nombre, rol, celular, email, foto)
    VALUES (?, ?, ?, ?, ?)
  `);

  const desarrolladores = [
    ['Ana Gabriela Varón Piñeros', 'Frontend Developer', '3001234567', 'ana@drinkhouse.com', ''],
    ['Valentina Martínez Herrera', 'UI Designer', '3002345678', 'valentina@drinkhouse.com', ''],
    ['Osnaider Narváez Ariza', 'Backend Developer', '3003456789', 'osnaider@drinkhouse.com', ''],
    ['Juan David Perez', 'Full Stack Developer', '3004567890', 'juan@drinkhouse.com', ''],
    ['Brandon Corredor', 'Project Developer', '3005678901', 'brandon@drinkhouse.com', '']
  ];

  desarrolladores.forEach(dev => insertDesarrollador.run(...dev));

  return db;
};

module.exports = { initDB };
