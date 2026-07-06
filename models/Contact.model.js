import db from "../config/db.js";

export const addInquiry = (name, email, phone, message) => {
  return new Promise((resolve, reject) => {
    db.query(
      `INSERT INTO contact_inquiries
      (name, email, phone, message)
      VALUES (?, ?, ?, ?)`,
      [name, email, phone, message],
      (err, result) => {
        if (err) reject(err);
        else resolve(result);
      }
    );
  });
};

export const getAllInquiries = () => {
  return new Promise((resolve, reject) => {
    db.query(
      "SELECT * FROM contact_inquiries ORDER BY created_at DESC",
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      }
    );
  });
};

export const getInquiryById = (id) => {
  return new Promise((resolve, reject) => {
    db.query(
      "SELECT * FROM contact_inquiries WHERE id = ?",
      [id],
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows[0]);
      }
    );
  });
};

export const deleteInquiry = (id) => {
  return new Promise((resolve, reject) => {
    db.query(
      "DELETE FROM contact_inquiries WHERE id = ?",
      [id],
      (err, result) => {
        if (err) reject(err);
        else resolve(result);
      }
    );
  });
};