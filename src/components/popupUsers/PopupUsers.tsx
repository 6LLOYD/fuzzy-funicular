import React from "react";

interface PopupProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export const PopupUsers = ({
  isOpen,
  onClose,
  title,
  children,
}: PopupProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-md bg-[#c0c0c0] border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] font-serif flex flex-col">
        <div className="bg-[#0000a8] text-white px-2 py-1 flex justify-between items-center border-b-2 border-black">
          <h2 className="font-bold text-lg m-0 truncate pr-4">{title}</h2>

          <button
            onClick={onClose}
            className="bg-[#c0c0c0] text-black font-extrabold px-2 leading-none active:border-inset"
            style={{
              borderTop: "2px solid #fff",
              borderLeft: "2px solid #fff",
              borderBottom: "2px solid #000",
              borderRight: "2px solid #000",
            }}
            aria-label="Fermer"
          >
            X
          </button>
        </div>

        <div className="p-6">{children}</div>
      </div>
    </div>
  );
};
