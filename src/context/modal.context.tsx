import { createContext, PropsWithChildren, useContext, useState } from "react";

import { DialogModal } from "@/components/DialogModal";

type ModalType = "ERROR" | "SUCCESS" | "CONFIRM";

type ModalProps = {
  type?: ModalType;
  title?: string;
  message: string;
  buttonTitle?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
};

type ModalContextType = {
  showModal: boolean;
  setShowModal: (value: boolean) => void;
  openModal: (props: ModalProps) => void;
  hideModal: () => void;
};

const ModalContext = createContext<ModalContextType>({} as ModalContextType);

export function ModalContextProvider({
  children,
}: Readonly<PropsWithChildren>) {
  const [showModal, setShowModal] = useState(false);
  const [modalProps, setModalProps] = useState({
    type: "SUCCESS" as ModalType,
    title: "Sucesso",
    message: "",
    buttonTitle: "",
    onCancel: () => setShowModal(false),
    onConfirm: () => {},
  });

  function openModal(params: ModalProps) {
    setShowModal(false);

    setModalProps({
      type: params.type!,
      title: params.title!,
      message: params.message,
      buttonTitle: params.buttonTitle!,
      onCancel: params.onCancel ?? hideModal,
      onConfirm: params.onConfirm ?? hideModal,
    });

    setShowModal(true);
  }

  function hideModal() {
    setShowModal(false);
  }

  return (
    <ModalContext.Provider
      value={{
        showModal,
        setShowModal,
        openModal,
        hideModal,
      }}
    >
      {children}
      <DialogModal
        type={modalProps.type}
        title={modalProps.title}
        message={modalProps.message}
        showModal={showModal}
        onConfirm={modalProps.onConfirm}
        onCancel={modalProps.onCancel}
      />
    </ModalContext.Provider>
  );
}

export function useModalContext() {
  return useContext(ModalContext);
}
