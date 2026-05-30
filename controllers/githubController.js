const axios = require("axios");
const db = require("../config/db");

// Analyze GitHub Profile and Save to Database
const analyzeProfile = async (req, res) => {
  try {
    const username = req.params.username;

    const response = await axios.get(
      `https://api.github.com/users/${username}`
    );

    const data = response.data;

    const accountCreated = data.created_at
      .replace("T", " ")
      .replace("Z", "");

    // Check if profile already exists
    db.query(
      "SELECT * FROM profiles WHERE github_username = ?",
      [data.login],
      (err, existingProfiles) => {
        if (err) {
          return res.status(500).json(err);
        }

        if (existingProfiles.length > 0) {
          return res.status(200).json({
            success: true,
            message: "Profile already analyzed",
            profile: existingProfiles[0]
          });
        }

        const sql = `
          INSERT INTO profiles (
            github_username,
            name,
            followers,
            following_count,
            public_repos,
            public_gists,
            account_created,
            profile_url
          )
          VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `;

        db.query(
          sql,
          [
            data.login,
            data.name,
            data.followers,
            data.following,
            data.public_repos,
            data.public_gists,
            accountCreated,
            data.html_url
          ],
          (err, result) => {
            if (err) {
              console.error(err);
              return res.status(500).json(err);
            }

            res.status(200).json({
              success: true,
              message: "Profile analyzed and saved successfully",
              insertedId: result.insertId,
              profile: {
                username: data.login,
                name: data.name,
                followers: data.followers,
                following: data.following,
                publicRepos: data.public_repos,
                publicGists: data.public_gists,
                accountCreated: accountCreated,
                profileUrl: data.html_url
              }
            });
          }
        );
      }
    );
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get All Profiles
const getAllProfiles = (req, res) => {
  db.query(
    "SELECT * FROM profiles",
    (err, results) => {
      if (err) {
        console.error(err);
        return res.status(500).json(err);
      }

      res.status(200).json(results);
    }
  );
};

// Get Profile By Username
const getProfileByUsername = (req, res) => {
  const username = req.params.username;

  db.query(
    "SELECT * FROM profiles WHERE github_username = ?",
    [username],
    (err, results) => {
      if (err) {
        console.error(err);
        return res.status(500).json(err);
      }

      if (results.length === 0) {
        return res.status(404).json({
          success: false,
          message: "Profile not found"
        });
      }

      res.status(200).json(results[0]);
    }
  );
};

module.exports = {
  analyzeProfile,
  getAllProfiles,
  getProfileByUsername
};