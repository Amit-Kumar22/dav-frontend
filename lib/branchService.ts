import { api } from './api';
import { API_ENDPOINTS } from './config';

// ─── Branch service ──────────────────────────────────────────────────────────
// School branches: each has its own attendance location, and the teachers and
// classes mapped to it. Unmapped teachers/classes use the main school location.

export interface Branch {
  id: number;
  name: string;
  address: string | null;
  latitude: number | null;
  longitude: number | null;
  allowedRadiusMeters: number;
  active: boolean;
  teachers: { userId: number; fullName: string }[];
  classes: { id: number; className: string }[];
}

export interface BranchPayload {
  name: string;
  address: string;
  latitude: number | null;
  longitude: number | null;
  allowedRadiusMeters: number | null;
  active: boolean;
  teacherUserIds: number[];
  classIds: number[];
}

export const getBranches = async (): Promise<Branch[]> => {
  const response = await api.get<{ result: Branch[] }>(API_ENDPOINTS.BRANCH.LIST);
  return response.data.result ?? [];
};

export const saveBranch = async (id: number | null, data: BranchPayload): Promise<Branch> => {
  const response =
    id === null
      ? await api.post<{ result: Branch }>(API_ENDPOINTS.BRANCH.LIST, data)
      : await api.put<{ result: Branch }>(API_ENDPOINTS.BRANCH.ITEM(id), data);
  return response.data.result;
};

export const deleteBranch = async (id: number): Promise<void> => {
  await api.delete(API_ENDPOINTS.BRANCH.ITEM(id));
};
