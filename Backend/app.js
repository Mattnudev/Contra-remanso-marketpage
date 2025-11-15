
const express = require('express');
const { Pool } = require('pg');
const cors = require('cors'); 

const app = express();
const PORT = 3001; 


app.use(cors()); 
app.use(express.json()); 


const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'DB_ContraRemanso', 
  password: 'klarence2015',       // Cambia a tu contraseña
  port: 5432,
});

app.get('/api/productos', async (req, res) => {
  try {
    const resultado = await pool.query('SELECT * FROM productos ORDER BY id');
    res.json(resultado.rows);
  } catch (error) {
    console.error('Error al consultar productos:', error);
    res.status(500).json({ message: 'Error en el servidor' });
  }
});


app.listen(PORT, () => {
  console.log('Servidor BACKEND corriendo en http:localhost:${PORT}');

  // Paso 1: Verificar la conexión con una query simple (SELECT NOW())
  pool.query('SELECT NOW()', (err, res) => {
    if (err) {
      console.error('Error al conectar con PostgreSQL:', err);
    } else {
      console.log('Conexión con PostgreSQL exitosa.');

      // Paso 2: Ejecutar la query deseada
      const querySQL = 'SELECT * FROM Categorias;'; // Ejemplo de consulta

      pool.query(querySQL, (queryErr, queryRes) => {
        if (queryErr) {
          console.error('Error al ejecutar la query:', queryErr);
        } else {
          // Paso 3: Mandar la respuesta (mostrar los resultados)
          console.log(`Query ejecutada: ${querySQL}`);
          console.log('Filas obtenidas:', queryRes.rows);
          // Opcional: mostrar cuántas filas se obtuvieron
          console.log(`Total de filas: ${queryRes.rowCount}`); 
        }
      });
    }
  });
});