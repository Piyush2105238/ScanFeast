import axiosInstance from "../utils/axios";

export const getAllMenuItemsByTableId = async (tableId) => {
  try {
    const {data} = await axiosInstance.get(`/customer/${tableId}`);
    if (!data.data) {
      throw new Error("No menu items found for this table.");
    }
    return data.data;
  } catch (err) {
    return { success: false, message: err.message };
  }
}