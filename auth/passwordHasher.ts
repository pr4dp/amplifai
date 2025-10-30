import crypto from "crypto";
import { compare } from "bcryptjs";

export function hashPassword(password: string, salt: string): Promise<string> {
  return new Promise((resolve, reject) => {
    crypto.scrypt(password.normalize(), salt, 64, (error, hash) => {
      if (error) reject(error);

      resolve(hash.toString("hex").normalize());
    });
  });
}

export async function comparePasswords({
  password,
  hashedPassword,
}: {
  password: string;
  hashedPassword: string;
}) {
  return compare(password, hashedPassword);
}
