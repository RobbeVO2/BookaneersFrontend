export interface Account {
  name: string;
  role: UserRole;
}

export enum UserRole {
  VOLUNTEER = 'VOLUNTEER',
  ADMIN = 'ADMIN'
}
