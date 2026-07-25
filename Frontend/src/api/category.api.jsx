import axiosInstance from "../utils/axios";

export const getAllCategory = async () => {
  try {
    const { data } = await axiosInstance.get(`/category/all`);

    return data;
  } catch (err) {
    console.log(err?.response?.data.message);
    throw err;
  }
};
