export interface CardData {
  name: string;
  link: string;
  _id: string;
  owner: string;
  createdAt: string;
  isLiked: boolean;
}

export interface NewCardData {
  name: string;
  link: string;
}