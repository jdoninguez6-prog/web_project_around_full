import type { FormEvent } from "react";

interface ConfirmDeleteProps {
  onConfirm: () => void;
}

function ConfirmDelete({ onConfirm }: ConfirmDeleteProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onConfirm();
  };

  return (
    <form className="popup__form" name="confirm-delete-form" onSubmit={handleSubmit}>
      <button className="button popup__button" type="submit">
        Sí
      </button>
    </form>
  );
}

export default ConfirmDelete;
