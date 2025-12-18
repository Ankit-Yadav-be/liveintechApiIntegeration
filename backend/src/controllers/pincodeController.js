
import axios from "axios";

export const getPincodeDetails = async (req, res) => {
  const { pincode } = req.params;

  const response = await axios.get(
    `https://api.postalpincode.in/pincode/${pincode}`
  );

  if (response.data[0].Status !== "Success") {
    return res.status(404).json({ message: "Invalid Pincode" });
  }

  res.json(response.data[0].PostOffice);
};
