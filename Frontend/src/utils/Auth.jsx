import { getRestaurant } from "../api/restaurant.api";
import {redirect} from "@tanstack/react-router"
import { login } from "../store/slices/Auth.slice";

export const checkAuth = async ({ context }) => {
  try {
    const store = context.store;
    const queryClient = context.queryClient;

    const restaurant = await queryClient.ensureQueryData({
      queryKey: ["currentRestaurant"],
      queryFn: getRestaurant,
    });
    if(!restaurant) return redirect({to : "/login"});
    store.dispatch(login(restaurant));

    const {isAuthenticated} = store.getState().auth;
    if(!isAuthenticated) return redirect({to : "/login"});
    return true;

  } catch (err) {
    console.log(err)
    return redirect({to : "/login"})
  }
};
