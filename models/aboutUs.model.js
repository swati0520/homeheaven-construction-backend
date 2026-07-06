import db from "../config/db.js";

export const getAboutUsContent = () => {
    return new Promise((resolve, reject) => {
        db.query(
            "SELECT * FROM aboutus_content WHERE id = ?",
            [1],
            (err, results) => {
                if (err) return reject(err);
                resolve(results[0] || null);
            }
        );
    });
};

export const updateAboutUsContent = (data) => {
    return new Promise((resolve, reject) => {
        const query = `
            UPDATE aboutus_content SET
                -- Section 1
                mini_tagline = ?,
                showcase_banner_image = COALESCE(?, showcase_banner_image),
                heading_row_1 = ?,
                gradient_heading_row_2 = ?,
                corporate_narrative = ?,

                -- Section 2
                capability_1_title = ?,
                capability_1_image = COALESCE(?, capability_1_image),
                capability_1_description = ?,

                capability_2_title = ?,
                capability_2_image = COALESCE(?, capability_2_image),
                capability_2_description = ?,

                capability_3_title = ?,
                capability_3_image = COALESCE(?, capability_3_image),
                capability_3_description = ?,

                -- Section 3
                spotlight_section_tag = ?,
                executive_leader_name = ?,
                designation_role = ?,
                profile_photo = COALESCE(?, profile_photo),
                linkedin_link = ?,
                mission_statement = ?

            WHERE id = ?
        `;

        const values = [
            // Section 1
            data.mini_tagline,
            data.showcase_banner_image || null,
            data.heading_row_1,
            data.gradient_heading_row_2,
            data.corporate_narrative,

            // Section 2
            data.capability_1_title,
            data.capability_1_image || null,
            data.capability_1_description,

            data.capability_2_title,
            data.capability_2_image || null,
            data.capability_2_description,

            data.capability_3_title,
            data.capability_3_image || null,
            data.capability_3_description,

            // Section 3
            data.spotlight_section_tag,
            data.executive_leader_name,
            data.designation_role,
            data.profile_photo || null,
            data.linkedin_link,
            data.mission_statement,

            1
        ];

        db.query(query, values, (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
};