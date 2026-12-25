const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

router.post("/login", async (req, res) => {
  const { phone, password } = req.body || {};
  if (typeof phone !== "string" || typeof password !== "string")
    return res.status(400).json({ error: "Phone and password required" });

  const user = await User.findOne({ phone });
  if (!user) return res.status(401).json({ error: "Invalid phone or password" });

  if (user.lockUntil && user.lockUntil > Date.now())
    return res.status(423).json({ error: "Account locked. Try again later" });

  // an old lock has expired, so start counting again
  if (user.lockUntil)
    await User.updateOne({ _id: user._id }, { failedAttempts: 0, $unset: { lockUntil: 1 } });

  if (!(await bcrypt.compare(password, user.passwordHash))) {
    const updated = await User.findByIdAndUpdate(
      user._id, { $inc: { failedAttempts: 1 } }, { new: true });
    if (updated.failedAttempts >= 5)
      await User.updateOne({ _id: user._id }, { lockUntil: Date.now() + 15 * 60 * 1000 });
    return res.status(401).json({ error: "Invalid phone or password" });
  }

  await User.updateOne({ _id: user._id }, { failedAttempts: 0, $unset: { lockUntil: 1 } });
  const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1d" });
  res.json({ token, user: { name: user.name, role: user.role, language: user.language } });
});

module.exports = router;