import mongoose from "mongoose";

const flightPriceSchema = new mongoose.Schema(
  {
    route_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Route",
      required: true
    },
    airline: { type: String, required: true },
    travel_date: { type: Date, required: true },
    price: { type: Number, required: true }
  },
  { timestamps: true }
);

flightPriceSchema.index({ route_id: 1, travel_date: 1 });

export default mongoose.model("FlightPrice", flightPriceSchema);
