import { get, post,put,destroy } from "./base";

 const EventServ = {
  index: (params) => get("/Shop", { params }),
  single: (id) => get(`/Shop/${id}`),
  create: (payload) => post("/Shop", payload),
  update: (id, payload) => put(`/Shop/${id}`, payload),
  remove: (id) => destroy(`/Shop/${id}`),


};

export default EventServ;