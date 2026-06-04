'use client';
import React from 'react';
import { TextField, Label, Input, FieldError, Select, ListBox, TextArea, Button } from "@heroui/react";


const AddFacilityPage = () => {
    const onSubmit = async(e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const facility =Object.fromEntries(formData.entries());
        console.log( facility);

        const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/facilities`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(facility)
        });

        const data = await res.json();
       
    };
  return (
    <div className="p-5 md:p-10 lg:p-20 max-w-7xl mx-auto">
    <h1 className="text-2xl font-bold mb-6">Add Facility</h1>
    
    <card>
        <form className="p-10 space-y-8 w-3xl" onSubmit={onSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Facility Name */}
          <div className="md:col-span-2">
            <TextField name="facilityName" isRequired>
              <Label>Facility Name</Label>
              <Input placeholder="Dhaka Sports Arena" className="rounded-2xl" />
              <FieldError />
            </TextField>
          </div>

          {/* Location */}
          <TextField name="location" isRequired>
            <Label>Location</Label>
            <Input placeholder="Dhaka, Bangladesh" className="rounded-2xl" />
            <FieldError />
          </TextField>

          {/* Category */}
          <div>
            <Select
              name="category"
              isRequired
              className="w-full"
              placeholder="Select sport type"
            >
              <Label>Sport Type</Label>
              <Select.Trigger className="rounded-2xl">
                <Select.Value />
                <Select.Indicator />
              </Select.Trigger>

              <Select.Popover>
                <ListBox>
                  <ListBox.Item id="Football" textValue="Football">
                    Football
                    <ListBox.ItemIndicator />
                  </ListBox.Item>

                  <ListBox.Item id="Cricket" textValue="Cricket">
                    Cricket
                    <ListBox.ItemIndicator />
                  </ListBox.Item>

                  <ListBox.Item id="Badminton" textValue="Badminton">
                    Badminton
                    <ListBox.ItemIndicator />
                  </ListBox.Item>

                  <ListBox.Item id="Tennis" textValue="Tennis">
                    Tennis
                    <ListBox.ItemIndicator />
                  </ListBox.Item>

                  <ListBox.Item id="Swimming" textValue="Swimming">
                    Swimming
                    <ListBox.ItemIndicator />
                  </ListBox.Item>

                  <ListBox.Item id="Gym" textValue="Gym">
                    Gym
                    <ListBox.ItemIndicator />
                  </ListBox.Item>
                </ListBox>
              </Select.Popover>
            </Select>
          </div>

          {/* Price */}
          <TextField name="pricePerHour" type="number" isRequired>
            <Label>Price (Per Hour)</Label>
            <Input type="number" placeholder="500" className="rounded-2xl" />
            <FieldError />
          </TextField>

          {/* Time Slot / Duration */}
          <TextField name="timeSlot" isRequired>
            <Label>Time Slot</Label>
            <Input placeholder="1 Hour / 2 Hours" className="rounded-2xl" />
            <FieldError />
          </TextField>

          {/* Available Date */}
          <div className="md:col-span-2">
            <TextField name="availableDate" type="date" isRequired>
              <Label>Available Date</Label>
              <Input type="date" className="rounded-2xl" />
              <FieldError />
            </TextField>
          </div>

          {/* Image URL */}
          <div className="md:col-span-2">
            <TextField name="imageUrl" isRequired>
              <Label>Image URL</Label>
              <Input
                type="url"
                placeholder="https://example.com/facility.jpg"
                className="rounded-2xl"
              />
              <FieldError />
            </TextField>
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <TextField name="description" isRequired>
              <Label>Description</Label>
              <TextArea
                placeholder="Describe the sports facility..."
                className="rounded-3xl"
              />
              <FieldError />
            </TextField>
          </div>

        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          variant="outline"
          className="rounded-none w-full bg-cyan-500 text-white"
        >
          Add Facility
        </Button>
      </form>
    </card>
    
    </div>
  );
};

export default AddFacilityPage;