"use client";

import { AlertDialog, Button } from "@heroui/react";
import { redirect } from "next/navigation";
import { RiDeleteBin6Line } from "react-icons/ri";

export function DeleteDialogue({ data }) {
    const { destinationName, _id } = data;

    const handleDelete = async () => {
        const res = await fetch(`http://localhost:5000/destinations/${_id}`, {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
        });

        const response = await res.json();
        redirect("/destinations");



    }
  return (
    <AlertDialog>
      <Button className="border bg-white rounded-none flex items-center justify-center gap-1 px-4 py-2  border-red-300 hover:bg-red-50 text-red-400 duration-300">
        <span>
          <RiDeleteBin6Line />
        </span>
        <p>Delete</p>
      </Button>
      <AlertDialog.Backdrop>
        <AlertDialog.Container>
          <AlertDialog.Dialog className="sm:max-w-100">
            <AlertDialog.CloseTrigger />
            <AlertDialog.Header>
              <AlertDialog.Icon status="danger" />
              <AlertDialog.Heading>Delete permanently?</AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <p>
                This will permanently delete <strong>{destinationName}</strong> and all of its data. This action cannot be undone.
              </p>
            </AlertDialog.Body>
            <AlertDialog.Footer>
              <Button slot="close" variant="tertiary">
                Cancel
              </Button>
              <Button onClick={handleDelete} variant="danger">
                Delete
              </Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </AlertDialog>
  );
}
