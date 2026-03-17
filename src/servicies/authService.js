import api from "../utils/axios";

export const login = async (data) => {

  const res = await api.post("/auth/login", data);

  localStorage.setItem("token", res.data.token);
  localStorage.setItem("role", res.data.role);

  return res.data;
};