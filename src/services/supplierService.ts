import { API_ENDPOINTS } from "@/config/api";

export interface SupplierData {
  id: number;
  kode_supplier: string;
  nama_supplier: string;
  nama_kontak: string | null;
  no_hp: string;
  email: string | null;
  alamat: string | null;
}

export interface SupplierPayload {
  kode_supplier: string;
  nama_supplier: string;
  nama_kontak: string;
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

export async function fetchSupplierApi(token: string, search = "") {
  const url = search.trim()
    ? `${API_ENDPOINTS.SUPPLIER}?search=${encodeURIComponent(search.trim())}`
    : API_ENDPOINTS.SUPPLIER;
  const res = await fetch(url, { headers: headers(token) });
  return handle<{ success: boolean; data: SupplierData[] }>(res);
}

export async function fetchDetailSupplierApi(token: string, id: number) {
  const res = await fetch(`${API_ENDPOINTS.SUPPLIER}/${id}`, {
    headers: headers(token),
  });
  return handle<{ success: boolean; data: SupplierData }>(res);
}

export async function createSupplierApi(
  token: string,
  payload: SupplierPayload,
) {
  const res = await fetch(API_ENDPOINTS.SUPPLIER, {
    method: "POST",
    headers: headers(token),
    body: JSON.stringify(payload),
  });
  return handle<{ success: boolean; message: string; data: SupplierData }>(res);
}

export async function updateSupplierApi(
  token: string,
  id: number,
  payload: SupplierPayload,
) {
  const res = await fetch(`${API_ENDPOINTS.SUPPLIER}/${id}`, {
    method: "PUT",
    headers: headers(token),
    body: JSON.stringify(payload),
  });
  return handle<{ success: boolean; message: string; data: SupplierData }>(res);
}

export async function deleteSupplierApi(token: string, id: number) {
  const res = await fetch(`${API_ENDPOINTS.SUPPLIER}/${id}`, {
    method: "DELETE",
    headers: headers(token),
  });
  return handle<{ success: boolean; message: string }>(res);
}
