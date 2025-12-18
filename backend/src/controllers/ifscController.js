import axios from "axios";

export const getIfscDetails = async (req, res) => {
  const { ifsc } = req.params;

  try {
    const response = await axios.get(`https://ifsc.razorpay.com/${ifsc}`);

    if (!response.data || Object.keys(response.data).length === 0) {
      return res.status(404).json({ message: "Invalid IFSC code" });
    }

    res.json(response.data);
  } catch (error) {
    res.status(404).json({ message: "Bank data not found" });
  }
};
