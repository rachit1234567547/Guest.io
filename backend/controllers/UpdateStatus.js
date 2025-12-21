const GuestRequest = require("../models/Request");


const updateStatus = async (req, res) => {
  const { guestEmail, status } = req.body;

  

  if (!guestEmail || !status) {
    return res.status(400).json({ error: "guestEmail and status are required" });
  }

  try {
    const updatedRequest = await GuestRequest.findOneAndUpdate(
      { guestEmail },
      { status },
      { new: true }
    );
    return res.status(200).json({
      message: "Request status updated",
      request: updatedRequest,
    });
  } catch (error) {
    console.error("Approval error:", error);
    return res.status(500).json({ error: "Failed to update request" });
  }
}


module.exports = updateStatus;