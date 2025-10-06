import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://freshmart.lvh.me:5225/api"// <- ENV variable
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    window.dispatchEvent(new Event("api-start")); // Trigger progress start
    return config;
  },
  (error) => {
    window.dispatchEvent(new Event("api-end")); // Trigger progress end on error
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => {
    window.dispatchEvent(new Event("api-end")); // Trigger progress end
    return response;
  },
  (error) => {
    window.dispatchEvent(new Event("api-end")); // Trigger progress end on error
    return Promise.reject(error);
  }
);

apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers["Authorization"] = "Bearer " + token;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => {
    response = response.data;
    return response;
  },
  async (error) => {
    let res = error.response.data;
    if (res.message) {
      return Promise.reject(res);
    } else if (res.errors) {
      return Promise.reject(res.errors[0]);
    }
  }
);

const { get, post, put, delete: destroy } = apiClient;
export { get, post, put, destroy };
