import { get, post,put,destroy } from "./base";

 const ProductServ = {
  index: (params) => get("/Products", { params }),
  single: (id) => get(`/Products/${id}`),
  create: (payload) => post("/Products", payload),
  update: (id, payload) => put(`/Products/${id}`, payload),
  remove: (id) => destroy(`/Products/${id}`),


};

export default ProductServ;