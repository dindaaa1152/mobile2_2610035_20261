import { API_ENDPOINTS } from "@/config/api";

export interface PelangganData {
  id: number;
  kode_pelanggan: string;
  nama_pelanggan: string;
  no_hp: string | null;
  email: string | null;
  alamat: string | null;
}

export interface PelangganPayload {
  kode_pelanggan: string;
  nama_pelanggan: string;
  no_hp: string;
  email: string;
  alamat: string;
}

async function handle<T>(response: Response): Promise<T> {
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    if (data?.errors) {
      const firstKey = Object.keys(data.errors)[0];
      const firstMsg = data.errors[firstKey]?.[0];
      if (firstMsg) throw new Error(firstMsg);
    }
    throw new Error(
      data?.message || `Permintaan gagal (HTTP ${response.status}).`,
    );
  }
  return data as T;
}

const headers = (token: string) => ({
  Accept: "application/json",
  "Content-Type": "application/json",
  Authorization: `Bearer ${token}`,
});

export async function fetchPelangganApi(token: string, search = "") {
  const url = search.trim()
    ? `${API_ENDPOINTS.PELANGGAN}?search=${encodeURIComponent(search.trim())}`
    : API_ENDPOINTS.PELANGGAN;
  const res = await fetch(url, { headers: headers(token) });
  return handle<{ success: boolean; data: PelangganData[] }>(res);
}

export async function fetchDetailPelangganApi(token: string, id: number) {
  const res = await fetch(`${API_ENDPOINTS.PELANGGAN}/${id}`, {
    headers: headers(token),
  });
  return handle<{ success: boolean; data: PelangganData }>(res);
}

export async function createPelangganApi(
  token: string,
  payload: PelangganPayload,
) {
  const res = await fetch(API_ENDPOINTS.PELANGGAN, {
    method: "POST",
    headers: headers(token),
    body: JSON.stringify(payload),
  });
  return handle<{ success: boolean; message: string; data: PelangganData }>(
    res,
  );
}

export async function updatePelangganApi(
  token: string,
  id: number,
  payload: PelangganPayload,
) {
  const res = await fetch(`${API_ENDPOINTS.PELANGGAN}/${id}`, {
    method: "PUT",
    headers: headers(token),
    body: JSON.stringify(payload),
  });
  return handle<{ success: boolean; message: string; data: PelangganData }>(
    res,
  );
}

export async function deletePelangganApi(token: string, id: number) {
  const res = await fetch(`${API_ENDPOINTS.PELANGGAN}/${id}`, {
    method: "DELETE",
    headers: headers(token),
  });
  return handle<{ success: boolean; message: string }>(res);
}
