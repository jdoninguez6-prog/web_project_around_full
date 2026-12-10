// The one user type for the whole app.
// email only arrives for the logged-in user (the server hides it for others).
export interface UserData {
  _id: string;
  name: string;
  about: string;
  avatar: string;
  email?: string;
}