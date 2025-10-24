export const generateId = () => {
  return crypto.randomUUID() as string;
};
