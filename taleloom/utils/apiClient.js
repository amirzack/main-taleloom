import axios from "axios";
import { baseUrl } from "./baseUrl";

const apiClient = axios.create({
  baseURL: baseUrl,
  timeout: 15000,
});

export default apiClient;
