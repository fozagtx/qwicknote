"use client";

import { useState } from "react";
import AddThread from "../Addthread";
import { Button } from "./button";


export default function AddThreadModal() {
  const [open, setOpen] = useState(false);
  const handleClose = () => setOpen(false);

  return (
    <>
      <div className="flex justify-center">
        <Button
          onClick={() => setOpen(true)}
          className="px-6 py-2 bg-[#D3C6AA] text-[#354035] hover:bg-[#8F9090]"
        >
          Add Thread
        </Button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-black/50">
          <div className="relative max-h-[90vh] overflow-y-auto rounded-lg bg-[#354035] p-4 shadow-lg w-full max-w-xl">
            <button
              onClick={handleClose}
              className="absolute top-3 right-3 text-[#D3C6AA] hover:text-white"
            >
              &times;
            </button>
            <AddThread />
          </div>
        </div>
      )}
    </>
  );
}
