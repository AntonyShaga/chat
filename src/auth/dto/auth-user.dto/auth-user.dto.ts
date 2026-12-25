export class AuthUserDto {
  id!: string;
  name!: string;
  email!: string | null;
  phone!: string | null;
  emailVerifiedAt!: string | null;
  createdAt!: string;
  isTfaEnabled: boolean;
}
