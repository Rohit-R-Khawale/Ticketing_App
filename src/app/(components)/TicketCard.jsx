"use client";
import Link from "next/link";
// import { useEffect, useState } from "react";
import DeleteBlock from "./DeleteBlock";
import PriorityDisplay from "./PriorityDisplay";
import ProgressDisplay from "./ProgressDisplay";
import StatusDisplay from "./StatusDisplay";

function TicketCard({ ticket }) {
  //    function to format the Created At timestamp
  const formatTimeStamp = (timestamp) => {
    const options = {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    };
    const date = new Date(timestamp);
    const formaattedDate = date.toLocaleString("en-IN", options);

    return formaattedDate;
  };
  return (
    <div className="flex flex-col bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-4 m-2 border border-gray-100 hover:border-gray-200">
      <div className="flex items-center mb-4">
        <PriorityDisplay priority={ticket.priority} />
        <div className="ml-auto">
          <DeleteBlock id={ticket._id} />
        </div>
      </div>

      <Link href={"/TicketPage/" + ticket._id} style={{display:"contents"}}>
        <h4 className="font-semibold text-lg text-gray-800 mb-2">
          {ticket.title}
        </h4>
        <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent mb-3" />
        <p className="text-gray-600 whitespace-pre-wrap leading-relaxed mb-4">
          {ticket.description}
        </p>
        <div className="flex-grow"></div>
        <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
          <div className="flex flex-col space-y-2">
            <p className="text-xs text-gray-500 font-medium">
              {formatTimeStamp(ticket.createdAt)}
            </p>
            <ProgressDisplay progress={ticket.progress} />
            <p className="text-black">Progress: {ticket.progress}%</p>
          </div>
          <div className="flex items-center space-x-2">
            <StatusDisplay status={ticket.status} />
          </div>
        </div>
      </Link>
    </div>
  );
}

export default TicketCard;
