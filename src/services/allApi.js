import { commonApi } from "./commonApi"
import { serverURL } from "./serverURL"

// Review APIs
export const addReviewAPI = async (reqBody) => {
  return await commonApi("POST", `${serverURL}/reviews`, reqBody);
};

export const getReviewsByMovieIdAPI = async (movieId) => {
  return await commonApi("GET", `${serverURL}/reviews?movieId=${movieId}`);
};

export const updateReviewAPI = async (id, reqBody) => {
  return await commonApi("PUT", `${serverURL}/reviews/${id}`, reqBody);
};

export const deleteReviewAPI = async (id) => {
  return await commonApi("DELETE", `${serverURL}/reviews/${id}`, "");
};

// Authentication APIs
export const registerAPI = async (reqBody) => {
  return await commonApi("POST", `${serverURL}/users`, reqBody);
};

export const loginAPI = async (email, password) => {
  return await commonApi("GET", `${serverURL}/users?email=${email}&password=${password}`);
};