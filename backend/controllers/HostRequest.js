const GuestRequest = require("../models/Request");

const fetchGuestRequests = async (req, res) => {
  try {
    const ownerEmail = req.query.ownerEmail;
    const requests = await GuestRequest.find({ ownerEmail });
    if(requests.length === 0) {
      const requests2 = await GuestRequest.find({ guestEmail: ownerEmail });
      res.status(200).json({request:requests2,role:"guest"});
    } else {
      res.status(200).json({request:requests,role:"host"});
    }
  } catch (error) {
    console.error("Error fetching guest requests:", error);
    res.status(500).json({ error: "Failed to fetch guest requests" });
  }
};

module.exports = fetchGuestRequests;
