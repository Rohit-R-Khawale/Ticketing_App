"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
function TicketForm({ticket}) {
    const router =useRouter();
    // console.log("ticket");
    // console.log(ticket);
    const EDITMODE = ticket._id==="new"?false:true;
  // this is the initial state of the useState formData
  const startingTicketData = {
    title: "",
    description: "",
    priority: 1,
    status: "not started",
    progress: 0,
    category: "Software Problem",
  };

  if(EDITMODE){
    startingTicketData.title = ticket.title;
    startingTicketData.description = ticket.description;
    startingTicketData.priority = ticket.priority;
    startingTicketData.status = ticket.status;
    startingTicketData.progress = ticket.progress;
    startingTicketData.category = ticket.category;
  }

  const handleChange = (e) => {
    // setFormData(e.title);
    const value = e.target.value;
    // The name defines the field to which the value belong
    const name = e.target.name;
    setFormData((prevState) => ({ ...prevState, [name]: value }));
    // console.log(name);
    // console.log(value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(formData);
    if(EDITMODE){
      const res=await fetch("/api/Tickets/"+ticket._id,{
        method:"PUT",
        body:JSON.stringify({formData}),
        "content-type":"application/json"
    })

    if(!res.ok){
        throw new  Error("Failed to Update ticket");
    }

    }else{
    const res=await fetch("/api/Tickets",{
        method:"POST",
        body:JSON.stringify({formData}),
        "content-type":"application/json"
    })

    if(!res.ok){
        throw new Error("Failed to create a ticket");
    }
  }

    router.refresh();
    router.push("/");
    
  };
  const [formData, setFormData] = useState(startingTicketData);
  return (
    <div className="flex justify-center">
      <form
        className="flex flex-col gap-3 w-1/2"
        method="POST"
        onSubmit={handleSubmit}
      >
        {/* Heading */}
        <h3>{EDITMODE?"Update Your Ticket":"Create your ticket"}</h3>
        {/* Title */}
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          name="title"
          placeholder="Title"
          onChange={handleChange}
          required={true}
          value={formData.title}
        />

        {/* Description */}
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          placeholder="description"
          onChange={handleChange}
          rows={4}
          required={true}
          value={formData.description}
        />

        {/* Priority */}
        <label htmlFor="priority-radio">Priority</label>
        <div className="space-x-4" id="priority-radio">
          <span>
              <input
                id="priority-1"
                type="radio"
                name="priority"
                placeholder="priority"
                onChange={handleChange}
                required={true}
                value={1}
                checked={formData.priority == 1}
              />
              <label htmlFor="priority-1">1</label>
          </span>

          <span>
              <input
                id="priority-2"
                type="radio"
                name="priority"
                placeholder="priority"
                onChange={handleChange}
                required={true}
                value={2}
                checked={formData.priority == 2}
              />
              <label htmlFor="priority-2">2</label>
          </span>

          <span>
              <input
                id="priority-3"
                type="radio"
                name="priority"
                placeholder="priority"
                onChange={handleChange}
                required={true}
                value={3}
                checked={formData.priority == 3}
              />
              <label htmlFor="priority-3">3</label>
          </span>

          <span>
              <input
                id="priority-4"
                type="radio"
                name="priority"
                placeholder="priority"
                onChange={handleChange}
                required={true}
                value={4}
                checked={formData.priority == 4}
              />
              <label htmlFor="priority-4">4</label>
          </span>

          <span>
              <input
                id="priority-5"
                type="radio"
                name="priority"
                placeholder="priority"
                onChange={handleChange}
                required={true}
                value={5}
                checked={formData.priority == 5}
              />
              <label htmlFor="priority-5">5</label>
          </span>
        </div>

        {/* Category */}
        <label htmlFor="category">category</label>
        <select
          name="category"
          id="category"
          value={formData.category}
          onChange={handleChange}
        >
          <option value="Hardware Problem">Hardware Problem</option>
          <option value="Software Problem">Software Problem</option>
          <option value="Machine Problem">Machine Problem</option>
          <option value="AI Problem">AI Problem</option>        
          <option value="Project">Project</option>        
        </select>

        {/* Progress */}
        <label htmlFor="progress">Progress: {formData.progress}</label>
        <input
          id="progress"
          type="range"
          name="progress"
          min="0"
          max="100"
          value={formData.progress}
          onChange={handleChange}
        />

        {/* Status */}
        <label htmlFor="status">Status</label>
        <select
          name="status"
          id="status"
          value={formData.status}
          onChange={handleChange}
        >
          <option value="not started">not started</option>
          <option value="started">started</option>
          <option value="done">done</option>
        </select>

        {/* Submit Button */}
        <input type="submit" className="btn" value={EDITMODE?"Update Ticket":"Create ticket"} />
      </form>
    </div>
  );
}

export default TicketForm;
