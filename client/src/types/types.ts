
import type { ReactNode } from "react";
import type { UserData } from "./CardData";

export type { UserData, CardData } from "./CardData";

export interface PopupConfig {
  title?: string;
  children: ReactNode;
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
