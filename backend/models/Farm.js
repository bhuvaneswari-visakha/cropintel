const { Schema, model } = require("mongoose");

module.exports = model("Farm", new Schema({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
  district: { type: String, required: true },
  mandal: { type: String, required: true },
  village: { type: String, required: true },
  location: {
    latitude: { type: Number, min: -90, max: 90 },
    longitude: { type: Number, min: -180, max: 180 }
  },
  areaAcres: { type: Number, required: true, min: 0.1 }
}));