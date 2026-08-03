export type ActionSuccess<T> = {
  succes: true;
  data?: T;
  message?: string;
};

export type ActionError = {
  succes: false;
  error: string;
  fieldErrors?: Partial<Record<string, string[]>>;
};

export type ActionResponse<T> = ActionSuccess<T> | ActionError;
