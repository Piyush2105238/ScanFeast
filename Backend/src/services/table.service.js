import {
  createTable,
  findTableById,
  findTableByRestaurantId,
  findTableByRestaurantIdAndTableNumber,
} from "../dao/table.dao.js";

export const addTableService = async (tableData) => {
  const tableDetails = await findTableByRestaurantIdAndTableNumber(tableData);
  if (tableDetails) throw new Error("table Number already exists");
  const table = await createTable(tableData);

  return table;
};

export const getAllTableService = async (restaurant) => {
  const { id } = restaurant;
  const tables = await findTableByRestaurantId(id);
  return tables;
};

export const getTableService = async (id) => {
  const table = await findTableById(id);
  return table;
};
