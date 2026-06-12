const mysql = require('mysql2/promise');

async function setupDatabase() {
  try {
    // Connect to MySQL server (without database selected yet)
    console.log('Connecting to MySQL...');
    const connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: '' // Default XAMPP/WAMP password
    });

    console.log('Creating database "hiddenhive" if it does not exist...');
    await connection.query('CREATE DATABASE IF NOT EXISTS hiddenhive');
    
    // Switch to hiddenhive database
    await connection.query('USE hiddenhive');

    console.log('Creating "places" table...');
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS places (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        city VARCHAR(100) NOT NULL,
        category VARCHAR(100),
        description TEXT,
        submitter VARCHAR(100),
        status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
        lat DECIMAL(10, 8),
        lng DECIMAL(11, 8),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;
    await connection.query(createTableQuery);

    console.log('Checking for existing data...');
    const [rows] = await connection.query('SELECT COUNT(*) as count FROM places');
    
    if (rows[0].count === 0) {
      console.log('Inserting initial data...');
      // Insert some initial data (including coordinates for the map)
      const initialData = [
        ['Statue of Unity', 'Kevadia', 'Heritage / History', 'The tallest statue in the world, surrounded by beautiful nature and the Narmada River.', 'Admin', 'approved', 21.8380, 73.7191],
        ['Laxmi Vilas Palace', 'Vadodara', 'Heritage / History', 'A majestic palace built by Maharaja Sayajirao Gaekwad III.', 'Admin', 'approved', 22.2936, 73.1904],
        ['Somnath Temple', 'Somnath', 'Religious / Spiritual', 'First among the twelve Aadi Jyotirlingas of India, located on the western coast.', 'Admin', 'approved', 20.8880, 70.4010],
        ['Gir National Park', 'Junagadh', 'Nature / Wildlife', 'The only place in the world outside Africa where a lion can be seen in its natural habitat.', 'Admin', 'approved', 21.1685, 70.8404]
      ];
      
      const insertQuery = `
        INSERT INTO places (name, city, category, description, submitter, status, lat, lng)
        VALUES ?
      `;
      await connection.query(insertQuery, [initialData]);
    }

    console.log('✅ Database setup successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Database Setup Failed:');
    console.error(error.message);
    if (error.code === 'ECONNREFUSED') {
      console.error('\nNOTE: MySQL is not running or the port is wrong. Please start MySQL (e.g., via XAMPP) and try again.');
    } else if (error.code === 'ER_ACCESS_DENIED_ERROR') {
      console.error('\nNOTE: Access denied for root user. Do you have a password set on your MySQL root user? Edit setup_db.js to add it.');
    }
    process.exit(1);
  }
}

setupDatabase();
