import api from "./axios";

export const addKnowledge = (data) =>
  api.post("/knowledge", data);
