import { API_URL } from "./config";
import type { UserData } from "../types/UserData";

interface Credentials {
  email: string;
  password: string;
}

interface SigninResponse {
  token: string;
  user: UserData;
}

const getResponseData = (res: Response) =>
  res.ok ? res.json() : Promise.reject(`Error: ${res.status}`);

const auth = {
  register({ email, password }: Credentials): Promise<UserData> {
    return fetch(`${API_URL}/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    }).then(getResponseData);
  },

  authorize({ email, password }: Credentials): Promise<SigninResponse> {
    return fetch(`${API_URL}/signin`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    }).then(getResponseData);
  },

  // Checks a saved token by asking our server who it belongs to.
  getContent(token: string): Promise<UserData> {
    return fetch(`${API_URL}/users/me`, {
      headers: { Authorization: `Bearer ${token}` },
    }).then(getResponseData);
  },
};

export default auth;