const router = require("express").Router();
const User = require("../models/User");
const Farm = require("../models/Farm");
const { requireAuth, requireRole } = require("../middleware/auth");

const farmer = [requireAuth, requireRole("farmer")];
const fields = ["district", "mandal", "village", "location", "areaAcres"];
const pick = (body = {}, keys) =>
  Object.fromEntries(keys.filter(k => body[k] !== undefined).map(k => [k, body[k]]));
const view = "name phone role language";

router.get("/profile", requireAuth, async (req, res) => {
  res.json(await User.findById(req.user.id).select(view));
});

router.put("/profile", requireAuth, async (req, res) => {
  res.json(await User.findByIdAndUpdate(req.user.id, pick(req.body, ["name", "language"]),
    { new: true, runValidators: true }).select(view));
});

router.post("/farms", farmer, async (req, res) => {
  res.status(201).json(await Farm.create({ ...pick(req.body, fields), userId: req.user.id }));
});

router.get("/farms", farmer, async (req, res) => {
  res.json(await Farm.find({ userId: req.user.id }));
});

router.put("/farms/:id", farmer, async (req, res) => {
  const farm = await Farm.findOneAndUpdate({ _id: req.params.id, userId: req.user.id },
    pick(req.body, fields), { new: true, runValidators: true });
  if (!farm) return res.status(404).json({ error: "Farm not found" });
  res.json(farm);
});

router.use((err, req, res, next) => {
  if (["ValidationError", "CastError"].includes(err.name))
    return res.status(400).json({ error: "Invalid details" });
  next(err);
});

module.exports = router;