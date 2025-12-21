const { json } = require("express");
const GuestRequest = require("../models/Request");
const User = require("../models/User");
const House = require("../models/HouseModel");

/**
 * CREATE GUEST REQUEST
 */
const CreateGuestRequest = async (req, res) => {
  try {
    const { ownerEmail, guestEmail, houseId, selfie, FromDate, ToDate } = req.body;

    const existingRequest = await GuestRequest.findOne({
      ownerEmail,
      guestEmail
    });


    if(existingRequest) {
      return res.status(400).json({ error: "Already requested" });
    }

    const newRequest = new GuestRequest({
      ownerEmail,
      guestEmail,
      houseId,
      selfie,
      checkIn: FromDate,
      checkOut: ToDate,
    });
    await newRequest.save();

    return res.status(201).json({
      message: "Guest request submitted successfully",
      request: newRequest
    });

  } catch (error) {
    console.error("Error saving request:", error);
    res.status(500).json({ error: "Failed to submit guest request" });
  }
};


const findGuestProfile = async (req, res) => {
  const { guestEmail } = req.query;
 

  try {
    const guestProfile = await User.findOne(
      { email: guestEmail}
    );

    if (!guestProfile) {
      return res.status(404).json({ message: "Guest not found" });
    }
    return res.status(200).json(guestProfile);

  } catch (error) {
    console.error("Error fetching guest profile:", error);
    res.status(500).json({ error: "Failed to fetch guest profile" });
  }
};

const createHouse = async (req, res) => {
  const dataField = req.body;
  const useData = {
    owner: dataField.owner,
    address: dataField.address,
    service: dataField.services,
    serviceType: dataField.serviceType,
    housePhoto: dataField.housePhoto,
  }

  try {
    const house = new House(useData);
    await house.save();
    res.status(201).json({ message: "House created successfully", house });
    
  } catch (error) {
    console.error("Error creating house:", error);
    res.status(500).json({ error: "Failed to create house" });
  }
}


module.exports = {
  CreateGuestRequest,
  findGuestProfile,
  createHouse
};
