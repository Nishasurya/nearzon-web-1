// AuthServ.js
import { get, post } from "./base.js";



const AuthServ = {
  single: () => {
    return get(`/auth/me`);
  },

  
  login: (payload) => post("/Account/login", payload),
  register: (payload) => post("/Account/register", payload),

  
  isLogged: () => {
    let token = localStorage.getItem("token");
    return token ? true : true;
  },
  logout: () => {
    localStorage.clear();
  },
  getUser: () => {
    let user = localStorage.getItem("user");
    return JSON.parse(user);
  },


  updateUser: () => {
    let user = localStorage.getItem("user");
    return JSON.parse(user);
  },
};

export default AuthServ;
