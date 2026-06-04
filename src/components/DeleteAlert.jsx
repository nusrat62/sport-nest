"use client";

import { TrashBin } from "@gravity-ui/icons";
import {AlertDialog, Button} from "@heroui/react";

export function DeleteAlert({facility}) {
    const {_id,facilityName} = facility;

    const handleDelete = async () => {
        const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/facilities/${_id}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            }   
        });
        const data = await res.json();
        redirect('/facilities');
        console.log(data);
    };
  return (
    <AlertDialog>
      <Button className="flex items-center gap-2 px-5 py-2 mb-3 border border-red-500 text-red-600 rounded-xl hover:bg-red-500 hover:text-white transition-all duration-200" variant="outline"><TrashBin/>
        Delete
      </Button>
      <AlertDialog.Backdrop>
        <AlertDialog.Container>
          <AlertDialog.Dialog className="sm:max-w-[400px]">
            <AlertDialog.CloseTrigger />
            <AlertDialog.Header>
              <AlertDialog.Icon status="danger" />
              <AlertDialog.Heading>Delete facility permanently?</AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <p className="text-sm text-gray-600 leading-relaxed">
  You are about to permanently delete{" "}
  <strong className="text-gray-900">{facilityName}</strong>.
  This action cannot be undone and all related data will be removed
  from the system.
</p>
            </AlertDialog.Body>
            <AlertDialog.Footer>
              <Button slot="close" variant="tertiary">
                Cancel
              </Button>
              <Button onClick={handleDelete} slot="close" variant="danger">
                Delete 
              </Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </AlertDialog>
  );
}