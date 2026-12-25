const { Schema, model } = require("mongoose");

module.exports = model("User", new Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ["farmer", "officer"], default: "farmer" },
  language: { type: String, default: "te" },
  consentAt: { type: Date, required: true },
  passkeys: [{ credentialId: String, publicKey: Buffer, counter: Number, transports: [String] }],
  recoveryCodeHash: String,
  securityQuestions: [{ question: String, answerHash: String }],
  failedAttempts: { type: Number, default: 0 },
  lockUntil: Date
}, { timestamps: true }));