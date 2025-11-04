export interface JwtPayload {
  _id: string;
  role: string;
  name: string;
  email: string;
}

export interface ILogin {
  email: string;
  password: string;
}

export type RequestExtended = Request & {
  user: JwtPayload;
};

export interface ILoginResponse {
  access_token: string;
  role: string;
  name: string;
}