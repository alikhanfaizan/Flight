import mongoose from "mongoose";

const routeSchema = new mongoose.Schema(
  {
    from_city: { type: String, required: true },
    to_city: { type: String, required: true }
  },
  { timestamps: true }
);

export default mongoose.model("Route", routeSchema);
