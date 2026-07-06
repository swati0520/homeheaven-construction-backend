import db from "../config/db.js";

export const getHeroContent = () => {
  return new Promise((resolve, reject) => {
    db.query(
      "SELECT * FROM hero_content WHERE id = 1",
      (err, results) => {
        if (err) reject(err);
        else resolve(results[0]);
      }
    );
  });
};

export const saveHeroContent = (data) => {
  return new Promise((resolve, reject) => {
    db.query(
      `INSERT INTO hero_content (
        id, tagline, heading1, heading2, description, background_image,
        primary_button, secondary_button, card1_title, card1_description,
        card2_title, card2_description, card3_title, card3_description
      )
      VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        tagline = VALUES(tagline),
        heading1 = VALUES(heading1),
        heading2 = VALUES(heading2),
        description = VALUES(description),
        background_image = VALUES(background_image),
        primary_button = VALUES(primary_button),
        secondary_button = VALUES(secondary_button),
        card1_title = VALUES(card1_title),
        card1_description = VALUES(card1_description),
        card2_title = VALUES(card2_title),
        card2_description = VALUES(card2_description),
        card3_title = VALUES(card3_title),
        card3_description = VALUES(card3_description)`,
      [
        data.tagline,
        data.heading1,
        data.heading2,
        data.description,
        data.background_image, // Correct image state parsing array point
        data.primary_button,
        data.secondary_button,
        data.card1_title,
        data.card1_description,
        data.card2_title,
        data.card2_description,
        data.card3_title,
        data.card3_description
      ],
      (err, results) => {
        if (err) reject(err);
        else resolve(results);
      }
    );
  });
};