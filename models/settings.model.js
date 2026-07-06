import db from "../config/db.js";

export const getSettings = () => {
  return new Promise((resolve, reject) => {
    db.query(
      "SELECT * FROM settings WHERE id = 1",
      (err, results) => {
        if (err) reject(err);
        else resolve(results[0]);
      }
    );
  });
};

export const saveSettings = (data) => {
  return new Promise((resolve, reject) => {
    db.query(
      `UPDATE settings SET
        brand_name = ?,
        tagline = ?,
        logo_url = ?,
        footer_pitch = ?,
        footer_phone = ?,
        footer_email = ?,
        copyright_text = ?,
        linkedin_url = ?,
        instagram_url = ?,
        facebook_url = ?,
        whatsapp_url = ?
      WHERE id = 1`,
      [
        data.brand_name,
        data.tagline,
        data.logo_url,
        data.footer_pitch,
        data.footer_phone,
        data.footer_email,
        data.copyright_text,
        data.linkedin_url,
        data.instagram_url,
        data.facebook_url,
        data.whatsapp_url,
      ],
      (err, result) => {
        if (err) reject(err);
        else resolve(result);
      }
    );
  });
};