export const validateDateRange = (req, res, next) => {
  const { from, to } = req.query;

  if (!from || !to) {
    return res.status(400).json({ error: "from and to dates are required" });
  }

  const fromDate = new Date(from);
  const toDate = new Date(to);

  if (isNaN(fromDate) || isNaN(toDate)) {
    return res.status(400).json({ error: "Invalid date format" });
  }

  if (fromDate > toDate) {
    return res.status(400).json({ error: "from date must be before to date" });
  }

  next();
};
