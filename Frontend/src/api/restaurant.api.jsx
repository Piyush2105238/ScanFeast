import axiosInstance from "../utils/axios";

export const loginApi = async (form) => {
  try {
    const { data } = await axiosInstance.post(`/restaurant/login`, form);

    return data;
  } catch (err) {
    console.log(err.response.data.message);
    throw err;
  }
};

export const registerApi = async (form) => {
  try {
    const { data } = await axiosInstance.post(`/restaurant/register`, form);

    return data;
  } catch (err) {
    console.log(err.response.data.message);
    throw err;
  }
};

export const getRestaurant = async () => {
  try {
    const { data } = await axiosInstance.get(`/restaurant/me`);

    return data;
  } catch (err) {
    console.log(err.response.data.message);
  }
};
