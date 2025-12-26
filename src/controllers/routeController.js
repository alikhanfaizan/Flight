import Route from "../models/Route.js";
import FlightPrice from "../models/FlightPrice.js";

export const getRouteList = async (req, res) => {
  try {
    const routes = await Route.find({}, { from_city: 1, to_city: 1 });
    res.json(routes);
  } catch {
    res.status(500).json({ error: "Server error" });
  }
};

export const getRouteSummary = async (req, res) => {
  const { route_id } = req.params;
  const { from, to } = req.query;

  try {
    const routeExists = await Route.findById(route_id);
    if (!routeExists) {
      return res.status(404).json({ error: "Invalid route_id" });
    }

    const result = await FlightPrice.aggregate([
      {
        $match: {
          route_id: routeExists._id,
          travel_date: {
            $gte: new Date(from),
            $lte: new Date(to)
          }
        }
      },
      {
        $group: {
          _id: null,
          avg_price: { $avg: "$price" },
          min_price: { $min: "$price" },
          max_price: { $max: "$price" },
          total_records: { $sum: 1 }
        }
      }
    ]);

    res.json(result[0] || {});
  } catch {
    res.status(500).json({ error: "Server error" });
  }
};

export const getRouteTrends = async (req, res) => {
  const { route_id } = req.params;
  const { from, to } = req.query;

  try {
    const trends = await FlightPrice.aggregate([
      {
        $match: {
          route_id: new (await import("mongoose")).default.Types.ObjectId(route_id),
          travel_date: {
            $gte: new Date(from),
            $lte: new Date(to)
          }
        }
      },
      {
        $group: {
          _id: "$travel_date",
          avg_price: { $avg: "$price" },
          min_price: { $min: "$price" },
          max_price: { $max: "$price" },
          total_records: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    res.json(
      trends.map(t => ({
        date: t._id,
        avg_price: t.avg_price,
        min_price: t.min_price,
        max_price: t.max_price,
        total_records: t.total_records
      }))
    );
  } catch {
    res.status(500).json({ error: "Server error" });
  }
};
