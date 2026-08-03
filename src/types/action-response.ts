export type ActionSuccess<T> = {
  success: true;
  data?: T;
  message?: string;
};

export type ActionError = {
  success: false;
  error: string;
  fieldErrors?: Partial<Record<string, string[]>>;
};

export type ActionResponse<T> = ActionSuccess<T> | ActionError;
