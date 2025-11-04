import { ROLES } from 'src/public/constants';

export interface IUser {
  _id: string;
  role: ROLES;
  name: string;
  email: string;
  password: string;
  active: boolean;
}
