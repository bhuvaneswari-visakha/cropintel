const router = require("express").Router();
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const { generateRegistrationOptions, verifyRegistrationResponse } = require("@simplewebauthn/server");
const User = require("../models/User");

const pending = new Map();
const clean = s => s.trim().toLowerCase();

router.post("/register/options", async (req, res) => {
  const { name, phone, password, language, consent, questions } = req.body || {};
  if (!name || !/^\d{10}$/.test(phone) || !password || password.length < 8)
    return res.status(400).json({ error: "Name, 10-digit phone and 8+ character password required" });
  if (consent !== true) return res.status(400).json({ error: "Consent required" });
  if (!Array.isArray(questions) || questions.length !== 3 ||
      !questions.every(q => q?.question && typeof q.answer === "string" && q.answer.trim()))
    return res.status(400).json({ error: "Three questions and answers required" });
  if (await User.exists({ phone })) return res.status(409).json({ error: "Phone already registered" });
  const options = await generateRegistrationOptions({
  rpName: "CropIntel",
  rpID: process.env.RP_ID,
  userName: phone,
  userDisplayName: name,
  authenticatorSelection: { residentKey: "preferred", userVerification: "required" },
  supportedAlgorithmIDs: [-7, -257]
});
  const user = {
    name, phone, language, consentAt: new Date(),
    passwordHash: await bcrypt.hash(password, 10),
    securityQuestions: await Promise.all(questions.map(async q => ({
      question: q.question, answerHash: await bcrypt.hash(clean(q.answer), 10)
    })))
  };

  const regId = crypto.randomUUID();
  pending.set(regId, { user, challenge: options.challenge, expires: Date.now() + 5 * 60 * 1000 });
  res.json({ regId, options });
});

router.post("/register/verify", async (req, res) => {
  const { regId, response } = req.body || {};
  const entry = pending.get(regId);
  pending.delete(regId);
  if (!entry || entry.expires < Date.now())
    return res.status(400).json({ error: "Registration expired, start again" });

  const origins =  process.env.ORIGIN.split(",");

  let result;
  try {
    result = await verifyRegistrationResponse({
      response,
      expectedChallenge: entry.challenge,
      expectedOrigin: origins,
      expectedRPID: process.env.RP_ID
    });
  } catch (err) {
    console.error("Verify error:", err.message);
    return res.status(400).json({ error: err.message });
  }
  if (!result.verified) return res.status(400).json({ error: "Passkey verification failed" });

  const { id, publicKey, counter, transports } = result.registrationInfo.credential;
  const recoveryCode = crypto.randomBytes(8).toString("hex");
  await User.create({
    ...entry.user,
    passkeys: [{ credentialId: id, publicKey: Buffer.from(publicKey), counter, transports }],
    recoveryCodeHash: await bcrypt.hash(recoveryCode, 10)
  });
  res.status(201).json({ recoveryCode });
});

module.exports = router;