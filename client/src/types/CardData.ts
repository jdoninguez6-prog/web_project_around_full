
export interface UserData {
  _id: string;
  name: string;
  about: string;
  avatar: string;
}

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
