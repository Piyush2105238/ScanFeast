import {
  addTableService,
  getAllTableService,
  getTableService,
} from "../services/table.service.js";

export const addTable = async (req, res) => {
  const { restaurant } = req;
  const { tableNumber } = req.body;
  const table = await addTableService({
    restaurantId: restaurant.id,
    tableNumber,
  });
  return res.status(201).json(table);
};

export const getAllTable = async (req, res) => {
  const { restaurant } = req;
  const tables = await getAllTableService(restaurant);
  res.status(200).json({tables});
};

export const getTable = async (req, res) => {
    const {id} = req.params;
    const table = await getTableService(id);
    res.status(200).json(table);
  };