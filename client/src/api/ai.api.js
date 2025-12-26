import api from "./axios";

export const askAI = (payload) =>
  api.post("/ai/ask", payload);
