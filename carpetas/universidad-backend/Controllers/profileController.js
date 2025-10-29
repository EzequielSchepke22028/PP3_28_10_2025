const Profile = require('../Models/Profile');

exports.createProfile = async (req, res) => {
try {
const { userId, carrera, materias } = req.body;
const newProfile = new Profile({ userId, carrera, materias });
await newProfile.save();
res.status(201).json(newProfile);
} catch (err) {
res.status(500).json({ error: err.message });
}
};

exports.getProfiles = async (req, res) => {
try {
const { userId } = req.query;
const profiles = await Profile.find({ userId });
res.json(profiles);
} catch (err) {
res.status(500).json({ error: err.message });
}
};