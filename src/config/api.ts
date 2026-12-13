export const API_BASE_URL =
  "https://laravel-2610035-20261-production-c2a0f378.up.railway.app/api";
export const API_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, "");

export const API_ENDPOINTS = {
  LOGIN: `${API_BASE_URL}/login`,
  REGISTER: `${API_BASE_URL}/register`,
  PROFILE: `${API_BASE_URL}/profile`,

  UPDATE_PROFILE: `${API_BASE_URL}/profile`,
  UPDATE_PASSWORD: `${API_BASE_URL}/profile/password`,
  UPDATE_PHOTO: `${API_BASE_URL}/profile/photo`,

  PRODUK: `${API_BASE_URL}/produk`,
  PRODUK_REFERENSI: `${API_BASE_URL}/produk/referensi`,
  KATEGORI: `${API_BASE_URL}/kategori`,
  SATUAN: `${API_BASE_URL}/satuan`,

  PELANGGAN: `${API_BASE_URL}/pelanggan`,
  SUPPLIER: `${API_BASE_URL}/supplier`,

  LOGOUT: `${API_BASE_URL}/logout`,
};

export function getStorageImageUrl(path?: string | null): string | null {
  if (!path) return null;
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  return `${API_ORIGIN}/storage/${path.replace(/^\/+/, "")}`;
}
