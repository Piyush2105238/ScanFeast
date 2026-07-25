import axiosInstance from "../utils/axios";

export const getAllTable = async () => {
  try {
    const { data } = await axiosInstance.get(`/table/all`);

    return data;
  } catch (err) {
    console.log(err?.response?.data.message);
    throw err;
  }
};

export const addTable = async (tableData) => {
  try {
    const { data } = await axiosInstance.post(`/table/add`, {
      tableNumber: tableData,
    });

    return data;
  } catch (err) {
    console.log(err?.response?.data.message);
    throw err;
  }
};
