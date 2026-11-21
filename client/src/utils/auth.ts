
const AUTH_URL =
  "https://se-register-api.en.tripleten-services.com/v1";

interface AuthResponse {
  token: string;
}

interface RegisterData {
  email: string;
  password: string;
}

class Auth {
  private _getResponseData(res: Response) {
    if (res.ok) {
      return res.json();
    }

    return Promise.reject(`Error: ${res.status}`);
  }

  register({ email, password }: RegisterData) {
    return fetch(`${AUTH_URL}/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    }).then(this._getResponseData);
  }

  authorize({ email, password }: RegisterData): Promise<AuthResponse> {
    return fetch(`${AUTH_URL}/signin`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    }).then(this._getResponseData);
  }

  getContent(token: string) {
    return fetch(`${AUTH_URL}/users/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }).then(this._getResponseData);
  }
}

const auth = new Auth();

export default auth;
