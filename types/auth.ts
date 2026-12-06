export interface AdminAccount {
  id: number;
  name: string;
  email: string;
}

export interface AdminProfile {
  id: number;
  name: string;
  email: string;
}

export interface AdminLoginPayload {
  email: string;
  password: string;
}

export interface AdminLoginData {
  token: string;
  token_type: "Bearer";
  user: AdminProfile;
}

export interface AdminLoginResponse {
  data: AdminLoginData;
  message: string;
}