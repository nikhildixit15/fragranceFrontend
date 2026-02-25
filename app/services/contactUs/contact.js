import axiosClient from "../axiosClient/axios";

export async function saveContact(data) {
  return await axiosClient.post("/contact/saveContact", data);
}
export async function getAllContact() {
  return await axiosClient.get("/contact/getAllContact");
}
export async function getContactByDate(date) {
  return await axiosClient.get("/contact/getContactByDate", {
    params: { date }
  });
}