const bcrypt = require('bcryptjs');
const db = require('./backend/db');

async function resetAdmin() {
  const password = 'admin123';
  const hash = await bcrypt.hash(password, 10);
  console.log('Generated hash:', hash);

  db.query('DELETE FROM admins', () => {
    db.query(
      'INSERT INTO admins (username, password) VALUES (?, ?)',
      ['admin', hash],
      (err) => {
        if (err) {
          console.error('❌ Error:', err.message);
        } else {
          console.log('✅ Admin password reset successfully!');
          console.log('   Username: admin');
          console.log('   Password: admin123');
        }
        process.exit(0);
      }
    );
  });
}

resetAdmin();
