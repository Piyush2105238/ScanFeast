import tableModel from "../models/table.model.js";

export const createTable = async (tableData) => {
  const { restaurantId, tableNumber } = tableData;
  const table = await tableModel.create({ restaurantId, tableNumber });
  return table;
};

export const findTableById = async (tableId) => {
  const table = await tableModel.findOne({ _id: tableId });
  return table;
};

export const findTableByRestaurantId = async (restaurantId) => {
  const tables = await tableModel.find({ restaurantId });
  return tables;
};
export const findTableByRestaurantIdAndTableNumber = async (tableData) => {
  const { restaurantId, tableNumber } = tableData;
  const table = await tableModel.findOne({ restaurantId, tableNumber });
  return table;
};
