const router = require("express").Router();
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { generateAuthenticationOptions, verifyAuthenticationResponse } = require("@simplewebauthn/server");
const pending = new Map();

// includes the old password hash, so a reset token works only once
const secret = user => process.env.JWT_SECRET + user.passwordHash;

router.post("/reset/code", async (req, res) => {
  const { phone, recoveryCode } = req.body || {};
  if (typeof phone !== "string" || typeof recoveryCode !== "string")
    return res.status(400).json({ error: "Phone and recovery code required" });

  const user = await User.findOne({ phone });
  if (!user) return res.status(401).json({ error: "Invalid details" });
  if (user.lockUntil > Date.now())
    return res.status(423).json({ error: "Account locked. Try again later" });
  if (user.lockUntil) { user.failedAttempts = 0; user.lockUntil = undefined; }

  if (!(await bcrypt.compare(recoveryCode.trim().toLowerCase(), user.recoveryCodeHash))) {
    user.failedAttempts += 1;
    if (user.failedAttempts >= 5) user.lockUntil = Date.now() + 15 * 60 * 1000;
    await user.save();
    return res.status(401).json({ error: "Invalid details" });
  }

  user.failedAttempts = 0;
  await user.save();
  const resetToken = jwt.sign({ id: user._id, via: "code" }, secret(user), { expiresIn: "10m" });
  res.json({ resetToken });
});

router.post("/reset/password", async (req, res) => {
  const { resetToken, newPassword } = req.body || {};
  if (typeof newPassword !== "string" || newPassword.length < 8)
    return res.status(400).json({ error: "Password must be 8+ characters" });

  let user, data;
  try {
    user = await User.findById(jwt.decode(resetToken).id);
    data = jwt.verify(resetToken, secret(user));
  } catch {
    return res.status(401).json({ error: "Reset expired, verify again" });
  }

  user.passwordHash = await bcrypt.hash(newPassword, 10);
  user.failedAttempts = 0;
  user.lockUntil = undefined;

  let recoveryCode; // a used code is replaced
  if (data.via === "code") {
    recoveryCode = crypto.randomBytes(8).toString("hex");
    user.recoveryCodeHash = await bcrypt.hash(recoveryCode, 10);
  }
  await user.save();
  res.json({ message: "Password changed", recoveryCode });
});

router.post("/reset/questions", async (req, res) => {
  const { phone } = req.body || {};
  if (typeof phone !== "string") return res.status(400).json({ error: "Phone required" });

  const user = await User.findOne({ phone });
  if (!user) return res.status(401).json({ error: "Invalid details" });
  res.json({ questions: user.securityQuestions.map(q => q.question) });
});

router.post("/reset/questions/verify", async (req, res) => {
  const { phone, answers } = req.body || {};
  if (typeof phone !== "string" || !Array.isArray(answers) || answers.length !== 3 ||
      !answers.every(a => typeof a === "string"))
    return res.status(400).json({ error: "Phone and three answers required" });

  const user = await User.findOne({ phone });
  if (!user) return res.status(401).json({ error: "Invalid details" });
  if (user.lockUntil > Date.now())
    return res.status(423).json({ error: "Account locked. Try again later" });
  if (user.lockUntil) { user.failedAttempts = 0; user.lockUntil = undefined; }

  const results = await Promise.all(user.securityQuestions.map(
    (q, i) => bcrypt.compare(answers[i].trim().toLowerCase(), q.answerHash)));

  if (!results.every(Boolean)) {
    user.failedAttempts += 1;
    if (user.failedAttempts >= 5) user.lockUntil = Date.now() + 15 * 60 * 1000;
    await user.save();
    return res.status(401).json({ error: "Invalid details" });
  }

  user.failedAttempts = 0;
  await user.save();
  res.json({ resetToken: jwt.sign({ id: user._id, via: "questions" }, secret(user), { expiresIn: "10m" }) });
});


router.post("/reset/passkey/options", async (req, res) => {
  const { phone } = req.body || {};
  if (typeof phone !== "string") return res.status(400).json({ error: "Phone required" });
  const user = await User.findOne({ phone });
  if (!user) return res.status(401).json({ error: "Invalid details" });

  const options = await generateAuthenticationOptions({
    rpID: process.env.RP_ID,
    userVerification: "required",
    allowCredentials: user.passkeys.map(k => ({ id: k.credentialId, transports: [...k.transports] }))
  });
  const resetId = crypto.randomUUID();
  pending.set(resetId, { userId: user._id, challenge: options.challenge, expires: Date.now() + 5 * 60 * 1000 });
  res.json({ resetId, options });
});

router.post("/reset/passkey/verify", async (req, res) => {
  const { resetId, response } = req.body || {};
  const entry = pending.get(resetId);
  pending.delete(resetId);
  if (!entry || entry.expires < Date.now())
    return res.status(400).json({ error: "Request expired, start again" });

  try {
    const user = await User.findById(entry.userId);
    const key = user.passkeys.find(k => k.credentialId === response.id);
    const result = await verifyAuthenticationResponse({
      response,
      expectedChallenge: entry.challenge,
      expectedOrigin: process.env.ORIGIN.split(","),
      expectedRPID: process.env.RP_ID,
      credential: {
        id: key.credentialId,
        publicKey: new Uint8Array(key.publicKey),
        counter: key.counter
      }
    });
    if (!result.verified) throw new Error("Not verified");

    key.counter = result.authenticationInfo.newCounter;
    await user.save();
    res.json({ resetToken: jwt.sign({ id: user._id, via: "passkey" }, secret(user), { expiresIn: "10m" }) });
  } catch (err) {
    console.error("Passkey reset:", err.message);
    res.status(401).json({ error: "Passkey verification failed" });
  }
});

module.exports = router;