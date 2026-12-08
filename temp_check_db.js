const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database.db');
function q(sql, params = []) {
  return new Promise((resolve, reject) => db.all(sql, params, (err, rows) => err ? reject(err) : resolve(rows)));
}
(async () => {
  try {
    const users = await q('SELECT user_id, full_name, aadhaar_number, password, abha_linked FROM users ORDER BY user_id');
    console.log('USERS', JSON.stringify(users));
    const counts = await q('SELECT user_id, COUNT(*) AS cnt FROM medical_records GROUP BY user_id ORDER BY user_id');
    console.log('RECORD_COUNTS', JSON.stringify(counts));
  } catch (err) {
    console.error(err);
  } finally {
    db.close();
  }
})();