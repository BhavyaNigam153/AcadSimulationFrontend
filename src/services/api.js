import axios from "axios";

const API_BASE_URL = __APP_BACKEND_URL__;

const api = axios.create({
  baseURL: API_BASE_URL,
});

export async function fetchMetrics() {
  const response = await api.get("/metrics");
  return response.data;
}

export async function fetchHistory() {
  const response = await api.get("/history");
  return response.data;
}

export async function fetchHistoryRecord(recordId) {
  const response = await api.get(`/history/${recordId}`);
  return response.data;
}

export async function fetchPrediction(daysAhead) {
  const response = await api.get("/predict", {
    params: { daysAhead },
  });
  return response.data;
}

export async function fetchOptimizations(recordId) {
  const response = await api.get("/optimize", {
    params: recordId ? { recordId } : {},
  });
  return response.data;
}

export async function applyOptimization(payload) {
  const response = await api.post("/optimize/apply", payload);
  return response.data;
}

export async function fetchTimetableTemplate(recordId) {
  const response = await api.get("/timetable/template", {
    params: recordId ? { recordId } : {},
  });
  return response.data;
}

export async function saveTimetableDay(payload) {
  const response = await api.post("/timetable/save", payload);
  return response.data;
}

export async function uploadWorkbook(file) {
  const formData = new FormData();
  formData.append("file", file);

  const response = await api.post("/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
}
