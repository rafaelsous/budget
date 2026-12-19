import {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useState,
} from "react";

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
  const [modalProps, setModalProps] = useState<{
    type?: ModalType;
    title?: string;
    message: string;
    buttonTitle?: string;
    onCancel: () => void;
    onConfirm: () => void;
  }>({
    type: "SUCCESS",
    title: "Sucesso",
    message: "",
    onCancel: () => setShowModal(false),
    onConfirm: () => {},
  });

  const hideModal = useCallback(() => {
    setShowModal(false);
  }, []);

  const openModal = useCallback(
    (params: ModalProps) => {
      setModalProps({
        type: params.type,
        title: params.title,
        message: params.message,
        buttonTitle: params.buttonTitle,
        onCancel: params.onCancel ?? hideModal,
        onConfirm: params.onConfirm ?? hideModal,
      });

      setShowModal(true);
    },
    [hideModal],
  );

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
