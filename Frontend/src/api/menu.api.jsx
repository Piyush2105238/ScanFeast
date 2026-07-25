import axiosInstance from "../utils/axios";

export const getAllMenuItems = async () => {
  try {
    const { data } = await axiosInstance.get(`/menu/all`);
    return data;
  } catch (err) {
    console.log(err?.response?.data.message);
    throw err;
  }
};

export const addMenuItems = async (formData) => {
  try {
    const { data } = await axiosInstance.post(`/menu/add`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return data;
  } catch (err) {
    console.log(err?.response?.data.message);
    throw err;
  }
};

export const editMenuItem = async (id, updateData) => {
  try {
    const { data } = await axiosInstance.put(`/menu/edit/${id}`, updateData);
    return data;
  } catch (err) {
    console.log(err?.response?.data?.message);
    throw err;
  }
};

export const deleteMenuItem = async (id) => {
  try {
    const { data } = await axiosInstance.delete(`/menu/delete/${id}`);
    return data;
  } catch (err) {
    console.log(err?.response?.data?.message);
    throw err;
  }
};

export const changeMenuItemAvailability = async (id, isAvailable) => {
  try {
    const { data } = await axiosInstance.patch(`/menu/availability/${id}`, { isAvailable });
    return data;
  } catch (err) {
    console.log(err?.response?.data?.message);
    throw err;
  }
};