const HouseSchema =require("../models/HouseModel");

const GetHouses = async (req, res) => {
  try {
    const houses = await HouseSchema.find({});
    res.json(houses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports =GetHouses;