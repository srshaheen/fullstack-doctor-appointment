import bcrypt from "bcryptjs";

const SALT_ROUNDS = 12;

/**
 * Securely hashes a plain-text password using brcypt with a work factor of 12
 */

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS);
}

/**
 * Safely compares a candidate plain-text password agains a stored brcypt hash.
 * Uses constant time coparison under the hood to migitagate timing attacks
 */

export async function comparePassword(
  password: string,
  hash: string,
): Promise<boolean> {
  return bcrypt.compare(password, hash);
}
