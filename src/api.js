import axios from "axios";

const API_URL = "https://rsalogic.onrender.com/rsa"; // 🔥 replace

export const callRSA = async (value, key, n) => {
  const res = await axios.post(API_URL, {
    value: Number(value),
    key: Number(key),
    n: Number(n),
  });

  return res.data.output;
};
