import db from "../config/db.js";

export const getAllProducts = () => {
  return new Promise((resolve, reject) => {
    db.query(
      "SELECT * FROM products ORDER BY id DESC",
      (err, results) => {
        if (err) reject(err);
        else resolve(results);
      }
    );
  });
};

export const createProduct = (productData) => {
  const { name, category, image, availability, description } = productData;

  return new Promise((resolve, reject) => {
    db.query(
      "SELECT id FROM products WHERE name = ?",
      [name],
      (err, results) => {
        if (err) return reject(err);

        if (results.length > 0) {
          return reject(new Error("Product name already exists"));
        }

        db.query(
          `INSERT INTO products
          (name, category, image, availability, description)
          VALUES (?, ?, ?, ?, ?)`,
          [name, category, image, availability, description],
          (err, result) => {
            if (err) reject(err);
            else resolve(result);
          }
        );
      }
    );
  });
};

export const updateProduct = (id, productData) => {
  const { name, category, image, availability, description } = productData;

  return new Promise((resolve, reject) => {
    const query = image
      ? `UPDATE products
         SET name=?, category=?, image=?, availability=?, description=?
         WHERE id=?`
      : `UPDATE products
         SET name=?, category=?, availability=?, description=?
         WHERE id=?`;

    const values = image
      ? [name, category, image, availability, description, id]
      : [name, category, availability, description, id];

    db.query(query, values, (err, result) => {
      if (err) reject(err);
      else resolve(result);
    });
  });
};

export const deleteProduct = (id) => {
  return new Promise((resolve, reject) => {
    db.query(
      "DELETE FROM products WHERE id = ?",
      [id],
      (err, result) => {
        if (err) reject(err);
        else resolve(result);
      }
    );
  });
};