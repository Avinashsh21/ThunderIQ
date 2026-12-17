import axios from "axios";
export const http = axios.create({ baseURL: "/api", timeout: 15000 });
http.interceptors.request.use(c => { const t = localStorage.getItem("tiq_token"); if (t) c.headers.Authorization = `Bearer ${t}`; return c; });
export const errMsg = (e: unknown) => axios.isAxiosError(e) ? (e.response?.data?.error ?? e.message) : String(e);
export const get = <T,>(url: string, params?: object) => http.get<T>(url, { params }).then(r => r.data);
export const post = <T,>(url: string, body?: object) => http.post<T>(url, body).then(r => r.data);
export const patch = <T,>(url: string, body?: object) => http.patch<T>(url, body).then(r => r.data);
