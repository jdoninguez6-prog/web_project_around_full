import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";

import AuthHeader from "./AuthHeader/AuthHeader";
import Header from "./Header/Header";
import Main from "./Main/Main";
import Footer from "./Footer/Footer";

import EditProfile from "./Main/Popup/EditProfile/EditProfile";
import NewCard from "./Main/Popup/NewCard/NewCard";
import EditAvatar from "./Main/Popup/EditAvatar/EditAvatar";

import Login from "./Login/Login";
import Register from "./Register/Register";
import ProtectedRoute from "./ProtectedRoute/ProtectedRoute";
import InfoTooltip from "./InfoTooltip/InfoTooltip";

import api from "../utils/api";
import auth from "../utils/auth";
import CurrentUserContext from "../contexts/CurrentUserContext";

import type {
  UserData,
  CardData,
  PopupConfig,
} from "../types/types";

type ApiCard = Omit<CardData, "isLiked">;

function App() {
  const navigate = useNavigate();

  // One source of truth for the user: the profile from our server
  // (it includes the email, so no separate email state is needed).
  const [currentUser, setCurrentUser] = useState<UserData | null>(null);
  const [cards, setCards] = useState<CardData[]>([]);
  const [popup, setPopup] = useState<PopupConfig | null>(null);
  const [selectedCard, setSelectedCard] = useState<CardData | null>(null);

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isCheckingToken, setIsCheckingToken] = useState(true);
  const [isInfoTooltipOpen, setIsInfoTooltipOpen] = useState(false);
  const [isRegistrationSuccess, setIsRegistrationSuccess] = useState(false);

  const addLikeStatus = (card: ApiCard, userId: string): CardData => ({
    ...card,
    isLiked: card.likes.some((like) => like._id === userId),
  });

  // On start: if a token is saved, ask our server (GET /users/me) who it is.
  useEffect(() => {
    const token = localStorage.getItem("jwt");

    if (!token) {
      setIsCheckingToken(false);
      return;
    }

    auth
      .getContent(token)
      .then((user) => {
        setCurrentUser(user);
        setIsLoggedIn(true);
      })
      .catch((error: unknown) => {
        console.error("Token validation failed:", error);
        localStorage.removeItem("jwt");
        setCurrentUser(null);
        setIsLoggedIn(false);
      })
      .finally(() => {
        setIsCheckingToken(false);
      });
  }, []);

  // After logging in: load the profile and this user's cards.
  useEffect(() => {
    if (!isLoggedIn) return;

    Promise.all([api.getUserInfo(), api.getInitialCards()])
      .then(([userData, cardsData]: [UserData, ApiCard[]]) => {
        setCurrentUser(userData);
        setCards(
          cardsData.map((card) => addLikeStatus(card, userData._id)),
        );
      })
      .catch((error: unknown) => {
        console.error("Error loading Around data:", error);
      });
  }, [isLoggedIn]);

  const handleLogin = (email: string, password: string) => {
    auth
      .authorize({ email, password })
      .then((data) => {
        localStorage.setItem("jwt", data.token);
        setCurrentUser(data.user);
        setIsLoggedIn(true);
        navigate("/", { replace: true });
      })
      .catch((error: unknown) => {
        console.error("Login failed:", error);
        localStorage.removeItem("jwt");
        setIsRegistrationSuccess(false);
        setIsInfoTooltipOpen(true);
      });
  };

  const handleRegister = (email: string, password: string) => {
    auth
      .register({ email, password })
      .then(() => {
        setIsRegistrationSuccess(true);
        setIsInfoTooltipOpen(true);
        navigate("/signin", { replace: true });
      })
      .catch((error: unknown) => {
        console.error("Registration failed:", error);
        setIsRegistrationSuccess(false);
        setIsInfoTooltipOpen(true);
      });
  };

  // Logging out clears the token and everything of the previous user.
  const handleLogout = () => {
    localStorage.removeItem("jwt");
    setIsLoggedIn(false);
    setCurrentUser(null);
    setCards([]);
    setSelectedCard(null);
    setPopup(null);
    navigate("/signin", { replace: true });
  };

  const handleUpdateUser = (data: { name: string; about: string }) => {
    api
      .updateUserInfo(data)
      .then((userData) => {
        setCurrentUser(userData);
        setPopup(null);
      })
      .catch((error: unknown) => console.error(error));
  };

  const handleUpdateAvatar = (data: { avatar: string }) => {
    api
      .updateAvatar(data)
      .then((userData) => {
        setCurrentUser(userData);
        setPopup(null);
      })
      .catch((error: unknown) => console.error(error));
  };

  const handleAddCard = (data: { name: string; link: string }) => {
    api
      .addCard(data)
      .then((newCard) => {
        if (!currentUser) return;

        setCards((currentCards) => [
          addLikeStatus(newCard, currentUser._id),
          ...currentCards,
        ]);
        setPopup(null);
      })
      .catch((error: unknown) => console.error(error));
  };

  const handleLikeClick = (card: CardData) => {
    if (!currentUser) return;

    const request = card.isLiked
      ? api.removeLike(card._id)
      : api.addLike(card._id);

    request
      .then((updatedCard) => {
        const cardWithLikeStatus = addLikeStatus(updatedCard, currentUser._id);

        setCards((currentCards) =>
          currentCards.map((currentCard) =>
            currentCard._id === cardWithLikeStatus._id
              ? cardWithLikeStatus
              : currentCard,
          ),
        );
      })
      .catch((error: unknown) => console.error(error));
  };

  const handleDeleteClick = (card: CardData) => {
    api
      .deleteCard(card._id)
      .then(() => {
        setCards((currentCards) =>
          currentCards.filter((currentCard) => currentCard._id !== card._id),
        );

        setSelectedCard((currentSelectedCard) =>
          currentSelectedCard?._id === card._id ? null : currentSelectedCard,
        );
      })
      .catch((error: unknown) => console.error(error));
  };

  const handleClosePopup = () => setPopup(null);

  const handleCardClick = (card: CardData) => {
    setSelectedCard(card);
  };

  const handleCloseImagePopup = () => {
    setSelectedCard(null);
  };

  const handleOpenEditProfile = () => {
    setPopup({ title: "Editar perfil", children: <EditProfile /> });
  };

  const handleOpenNewCard = () => {
    setPopup({ title: "Nuevo lugar", children: <NewCard /> });
  };

  const handleOpenEditAvatar = () => {
    setPopup({ title: "Actualizar avatar", children: <EditAvatar /> });
  };

  if (isCheckingToken) {
    return <p>Loading...</p>;
  }

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <CurrentUserContext.Provider
                value={{
                  currentUser,
                  handleUpdateUser,
                  handleUpdateAvatar,
                  handleAddCard,
                }}
              >
                <div className="page__content">
                  <Header
                    email={currentUser?.email ?? ""}
                    onLogout={handleLogout}
                  />

                  <Main
                    cards={cards}
                    popup={popup}
                    selectedCard={selectedCard}
                    onClosePopup={handleClosePopup}
                    onCloseImagePopup={handleCloseImagePopup}
                    onCardClick={handleCardClick}
                    onOpenEditProfile={handleOpenEditProfile}
                    onOpenNewCard={handleOpenNewCard}
                    onOpenEditAvatar={handleOpenEditAvatar}
                    onLikeClick={handleLikeClick}
                    onDeleteClick={handleDeleteClick}
                  />

                  <Footer />
                </div>
              </CurrentUserContext.Provider>
            </ProtectedRoute>
          }
        />

        <Route
          path="/signin"
          element={
            isLoggedIn ? (
              <Navigate to="/" replace />
            ) : (
              <>
                <AuthHeader />
                <Login onLogin={handleLogin} />
              </>
            )
          }
        />

        <Route
          path="/signup"
          element={
            isLoggedIn ? (
              <Navigate to="/" replace />
            ) : (
              <>
                <AuthHeader />
                <Register onRegister={handleRegister} />
              </>
            )
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <InfoTooltip
        isOpen={isInfoTooltipOpen}
        isSuccess={isRegistrationSuccess}
        onClose={() => setIsInfoTooltipOpen(false)}
      />
    </>
  );
}

export default App;