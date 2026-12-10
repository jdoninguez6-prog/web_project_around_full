import type { UserData } from "./UserData";

export type { UserData } from "./UserData";

export interface CardData {
  _id: string;
  name: string;
  link: string;
  owner: UserData;
  likes: UserData[];
  createdAt: string;
  isLiked: boolean;
}

export interface NewCardData {
  name: string;
  link: string;
}