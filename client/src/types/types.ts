import type { ReactNode } from "react";

export interface PopupConfig {
  title?: string;
  children: ReactNode;
}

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
  owner: string;
  createdAt: string;
  isLiked: boolean;
}

export interface CurrentUserContextType {
  currentUser: UserData | null;

  handleUpdateUser: (data: {
    name: string;
    about: string;
  }) => void;

  handleUpdateAvatar: (data: {
    avatar: string;
  }) => void;

  handleAddCard: (data: {
    name: string;
    link: string;
  }) => void;
}