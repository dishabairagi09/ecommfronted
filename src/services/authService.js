import axios from "axios";
import { jwtDecode } from "jwt-decode";

export function signup(data) {
  return axios.post("http://localhost:8080/api/auth/signup", data);
}

export function saveToken(token) {
  localStorage.setItem("token", token);
}

export function getToken() {
  return localStorage.getItem("token");
}

export function logout() {
  localStorage.removeItem("token");
}

export function getUserRole() {
  const token = getToken();
  if (!token) return null;

  const decoded = jwtDecode(token);
  return decoded.role;
}

export function isAdmin() {
  return getUserRole() === "ROLE_ADMIN";
}

export function isLoggedIn() {
  return !!getToken();
}
