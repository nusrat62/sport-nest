"use client";
import { useState } from "react";
import { Pencil } from "lucide-react";
import {
  FieldError,
  Button,
  Input,
  Label,
  Modal,
  Surface,
  TextField,
  TextArea
} from "@heroui/react";

export function EditModal({ facility }) {
  const {
    _id,
    facilityName,
    location,
    pricePerHour,
    timeSlot,
    availableDate,
    imageUrl,
    description,
    category
  } = facility;

  const [isOpen, setIsOpen] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const updatedFacility = Object.fromEntries(formData.entries());

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/facilities/${_id}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedFacility)
      }
    );

    const data = await res.json();
    console.log(data);

    setIsOpen(false);
  };

  return (
    <Modal isOpen={isOpen} onOpenChange={setIsOpen}>
      {/* Trigger */}
      <div className="flex justify-end">
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 px-5 py-2 mb-3 border border-blue-500 text-blue-600 rounded-xl hover:bg-blue-500 hover:text-white transition-all duration-200"
        >
          <Pencil size={18} />
          Edit
        </button>
      </div>

      <Modal.Backdrop>
        <Modal.Container placement="center">
          <Modal.Dialog className="w-[95%] sm:w-full sm:max-w-lg max-h-[90vh] flex flex-col">

            <Modal.CloseTrigger />

            {/* Header */}
            <Modal.Header className="border-b pb-3 shrink-0">
              <h2 className="text-lg font-semibold">Edit Facility</h2>
              <p className="text-xs text-gray-500">
                Update facility information easily
              </p>
            </Modal.Header>

            {/* Body */}
            <Modal.Body className="p-0 flex-1 overflow-y-auto">
              <Surface className="h-full">

                <form
                  onSubmit={onSubmit}
                  className="p-4 md:p-8 space-y-6"
                >

                  <div className="bg-gray-50 rounded-xl p-3 md:p-4 text-center">
                    <p className="text-sm text-gray-600">
                      Fill all required fields carefully
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">

                    {/* Facility Name */}
                    <div className="md:col-span-2">
                      <TextField defaultValue={facilityName} name="facilityName" isRequired>
                        <Label>Facility Name</Label>
                        <Input />
                        <FieldError />
                      </TextField>
                    </div>

                    {/* Location */}
                    <TextField defaultValue={location} name="location" isRequired>
                      <Label>Location</Label>
                      <Input />
                    </TextField>

                    {/* Category */}
                    <TextField defaultValue={category} name="category" isRequired>
                      <Label>Category</Label>
                      <Input />
                    </TextField>

                    {/* Price */}
                    <TextField defaultValue={pricePerHour} name="pricePerHour" type="number" isRequired>
                      <Label>Price / Hour</Label>
                      <Input type="number" />
                    </TextField>

                    {/* Time Slot */}
                    <TextField defaultValue={timeSlot} name="timeSlot" isRequired>
                      <Label>Time Slot</Label>
                      <Input />
                    </TextField>

                    {/* Date */}
                    <div className="md:col-span-2">
                      <TextField defaultValue={availableDate} name="availableDate" type="date" isRequired>
                        <Label>Available Date</Label>
                        <Input type="date" />
                      </TextField>
                    </div>

                    {/* Image */}
                    <div className="md:col-span-2">
                      <TextField defaultValue={imageUrl} name="imageUrl" isRequired>
                        <Label>Image URL</Label>
                        <Input type="url" />
                      </TextField>
                    </div>

                    {/* Description */}
                    <div className="md:col-span-2">
                      <TextField defaultValue={description} name="description" isRequired>
                        <Label>Description</Label>
                        <TextArea />
                      </TextField>
                    </div>

                  </div>

                  {/* Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <Button
                      type="submit"
                      className="w-full sm:flex-1 bg-blue-500 text-white rounded-xl"
                    >
                      Save Changes
                    </Button>

                    <Button
                      type="button"
                      slot="close"
                      variant="secondary"
                      className="w-full sm:w-auto rounded-xl px-6"
                    >
                      Cancel
                    </Button>
                  </div>

                </form>

              </Surface>
            </Modal.Body>

          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}