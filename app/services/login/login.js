 import axiosClient from "../axiosClient/axios"
 
export async function signUp(data) {
  return await axiosClient.post("/login/signup", data);
}
export async function signIn(data) {
  return await axiosClient.post("/login/signin", data);
}
export async function changePassword(data) {
  return await axiosClient.post("/login/forgetPassword", data);
}