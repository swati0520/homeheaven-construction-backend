import db from "../config/db.js";

const loginUser = (email) => {
  return new Promise((resolve, reject) => {
    db.query(
      "SELECT * FROM admin WHERE email = ?",
      [email],
      (err, results) => {
        if (err) {
          reject(err);
        } else {
          resolve(results[0]);
        }
      }
    );
  });
};

export default loginUser;