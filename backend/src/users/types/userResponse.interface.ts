export class UserResponseInterface {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  is_verified: boolean;
  is_active: boolean;
  createdAt: Date;
  updatedAt: Date;
}