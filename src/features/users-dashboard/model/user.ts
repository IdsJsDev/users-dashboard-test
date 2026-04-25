export type UserRole = "admin" | "moderator" | "user";

export type User = {
  id: number;
  firstName: string;
  lastName: string;
  maidenName: string;
  age: number;
  gender: string;
  email: string;
  phone: string;
  username: string;
  birthDate: string;
  image: string;
  bloodGroup: string;
  eyeColor: string;
  address: {
    address: string;
    city: string;
    state: string;
    stateCode: string;
    postalCode: string;
    country: string;
  };
  company: {
    department: string;
    name: string;
    title: string;
    address: {
      city: string;
      state: string;
      country: string;
    };
  };
  university: string;
  role: UserRole;
};

export type UsersResponse = {
  users: User[];
  total: number;
  skip: number;
  limit: number;
};

export type SortKey = "firstName" | "lastName" | "age" | "role";
export type SortOrder = "asc" | "desc";

export type GetUsersParams = {
  page: number;
  limit: number;
  search: string;
  sortBy: SortKey;
  order: SortOrder;
};
