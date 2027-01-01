const captainModel = require("../models/captain.model.js");

module.exports.createCaptain = async ({
  fullname,
  lastname,
  email,
  color,
  plate,
  capacity,
  vehicleType,
}) => {
  if (
    !fullname ||
    !lastname ||
    !email ||
    !color ||
    !plate ||
    !capacity ||
    !vehicleType
  ) {
    throw new Error("All fields are required");
  }
  const captain = captainModel.create({
    fullname: {
      firstname,
      lastname,
    },
    email,
    password,
    vehicle: {
      color,
      plate,
      capacity,
      vehicleType,
    },
  });
  return captain;
};
