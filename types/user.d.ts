export interface User {
  id: number;
  email: string;
  isAdmin?: boolean;
}

export interface UserResponse extends User {
  token: string;
}

export interface UserRegisterReq {
  email: string;
  password: string;
}

export interface UserRegisterRes {
  error: string | null;
  message: string | null;
  user: User | null;
}

export type UserLoginReq = UserRegisterReq;

export interface UserLoginRes extends Omit<UserRegisterRes, "user"> {
  user: UserResponse | null;
}
