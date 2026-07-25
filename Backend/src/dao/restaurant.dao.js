import RestaurantModel from "../models/restaurant.model.js";
export const createRestaurant = async (restaurantData) => {
  const restaurant = await RestaurantModel.create(restaurantData);
  return restaurant;
};

export const findRestaurantByEmail = async (email) => {
  const restaurant = await RestaurantModel.findOne({ email });
  return restaurant;
};

export const findRestaurantByID = async (restaurantData) => {
  const restaurant = await RestaurantModel.findOne({ _id: restaurantData.id });
  return restaurant;
};
