import AsyncStorage from "@react-native-async-storage/async-storage";

export type RegisteredAccount = {
  name: string;
  email: string;
  password: string;
};

const ACCOUNTS_KEY = "registered-accounts";

const readAccounts = async (): Promise<RegisteredAccount[]> => {
  const storedAccounts = await AsyncStorage.getItem(ACCOUNTS_KEY);

  if (!storedAccounts) {
    return [];
  }

  const parsedAccounts: unknown = JSON.parse(storedAccounts);
  if (
    !Array.isArray(parsedAccounts) ||
    !parsedAccounts.every(
      (account) =>
        typeof account?.name === "string" &&
        typeof account?.email === "string" &&
        typeof account?.password === "string",
    )
  ) {
    throw new Error("Data akun tersimpan tidak valid.");
  }

  return parsedAccounts;
};

export const registerAccount = async (account: RegisteredAccount) => {
  const accounts = await readAccounts();
  const normalizedEmail = account.email.trim().toLowerCase();

  if (accounts.some((savedAccount) => savedAccount.email === normalizedEmail)) {
    return false;
  }

  accounts.push({ ...account, email: normalizedEmail });
  await AsyncStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  return true;
};

export const findRegisteredAccount = async (email: string) => {
  const accounts = await readAccounts();
  const normalizedEmail = email.trim().toLowerCase();

  return accounts.find((account) => account.email === normalizedEmail);
};
