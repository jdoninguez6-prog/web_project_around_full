import { API_URL } from "./config";

class Api {
  private _baseUrl: string;

  constructor(baseUrl: string) {
    this._baseUrl = baseUrl;
  }

  // Every request carries the saved token, read fresh each time.
  private _headers(): Record<string, string> {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    const token = localStorage.getItem("jwt");
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
    return headers;
  }

  private _getResponseData(res: Response) {
    if (res.ok) {
      return res.json();
    }
    return Promise.reject(`Error: ${res.status}`);
  }

  getInitialCards() {
    return fetch(`${this._baseUrl}/cards`, {
      headers: this._headers(),
    }).then(this._getResponseData);
  }

  getUserInfo() {
    return fetch(`${this._baseUrl}/users/me`, {
      headers: this._headers(),
    }).then(this._getResponseData);
  }

  updateUserInfo(data: { name: string; about: string }) {
    return fetch(`${this._baseUrl}/users/me`, {
      method: "PATCH",
      headers: this._headers(),
      body: JSON.stringify(data),
    }).then(this._getResponseData);
  }

  updateAvatar(data: { avatar: string }) {
    return fetch(`${this._baseUrl}/users/me/avatar`, {
      method: "PATCH",
      headers: this._headers(),
      body: JSON.stringify(data),
    }).then(this._getResponseData);
  }

  addCard(data: { name: string; link: string }) {
    return fetch(`${this._baseUrl}/cards`, {
      method: "POST",
      headers: this._headers(),
      body: JSON.stringify(data),
    }).then(this._getResponseData);
  }

  deleteCard(cardId: string) {
    return fetch(`${this._baseUrl}/cards/${cardId}`, {
      method: "DELETE",
      headers: this._headers(),
    }).then(this._getResponseData);
  }

  addLike(cardId: string) {
    return fetch(`${this._baseUrl}/cards/${cardId}/likes`, {
      method: "PUT",
      headers: this._headers(),
    }).then(this._getResponseData);
  }

  removeLike(cardId: string) {
    return fetch(`${this._baseUrl}/cards/${cardId}/likes`, {
      method: "DELETE",
      headers: this._headers(),
    }).then(this._getResponseData);
  }
}

const api = new Api(API_URL);

export default api;