import {
  createRestaurant,
  findRestaurantByEmail,
  findRestaurantByID,
} from "../dao/restaurant.dao.js";

export const registerRestaurantService = async (restaurantData) => {
  const existingRestaurant = await findRestaurantByEmail(restaurantData.email);
  if (existingRestaurant) {
    throw new Error("Restaurant already exists");
  }
  const restaurant = createRestaurant(restaurantData);

  return restaurant;
};
export const loginRestaurantService = async (restaurantData) => {
  const restaurant = await findRestaurantByEmail(restaurantData.email);
  if (!restaurant) {
    throw new Error("Invalid email or password");
  }
  const isPasswordCorrect = await restaurant.comparePassword(
    restaurantData.password
  );
  if (!isPasswordCorrect) {
    throw new Error("Invalid email or password");
  }

  return restaurant;
};

export const restaurantDetailsService = (restaurantData) => {
  const restaurant = findRestaurantByID(restaurantData);
  return restaurant;
};
