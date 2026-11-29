// Ganti alamat IP ini dengan IPv4 laptop Anda (cek lewat perintah ipconfig di CMD)
// Pastikan HP dan laptop terhubung ke jaringan Wi-Fi yang sama.
// Di Expo Web (browser laptop) boleh memakai 127.0.0.1 sementara.
export const API_BASE_URL = "https://dindagustikhairani-2610036-20261.ethiodeploy.app/api";
export const API_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, "");

export const API_ENDPOINTS = {
  LOGIN: `${API_BASE_URL}/login`,
  REGISTER: `${API_BASE_URL}/register`,
  PROFILE: `${API_BASE_URL}/profile`,
  UPDATE_PROFILE: `${API_BASE_URL}/profile`,
  UPDATE_PASSWORD: `${API_BASE_URL}/profile/password`,
  UPDATE_PHOTO: `${API_BASE_URL}/profile/photo`,
  LOGOUT: `${API_BASE_URL}/logout`,
};

// Ubah path relatif (profiles/user_1_xxx.webp) menjadi URL lengkap
export function getStorageImageUrl(path?: string | null): string | null {
  if (!path) return null;
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  return `${API_ORIGIN}/storage/${path.replace(/^\/+/, "")}`;
}
