import TicketCard from "./(components)/TicketCard";
// import { useEffect } from "react";

const getTickets = async () => {
  try {
    const res = await fetch("http://localhost:3000/api/Tickets", {
      cache: "no-store",
    });
    return res.json();
  } catch (error) {
    console.log("Failed to get the tickets", error);
  }
};
async function Dashboard() {
  const { tickets } = await getTickets();
  // console.log(tickets);

  const uniqueCategories = [
    ...new Set(tickets?.map(({ category }) => category)),
  ];

  // console.log(uniqueCategories);

  // differentiate the tickets based on their categories and then map them 👇

  return (
    <div>
      <div className="p-5">
        {tickets &&
          uniqueCategories?.map((uniqueCategory, categoryIndex) => (
            <div className="mb-4" key={categoryIndex}>
              <h2>{uniqueCategory}</h2>
              <div className="lg:grid grid-cols-2 xl:grid-cols-4">
                {tickets
                  .filter((ticket) => ticket.category == uniqueCategory)
                  .map((filteredTicket, index) => (
                    <TicketCard
                      id={index}
                      key={index}
                      ticket={filteredTicket}
                    />
                  ))}
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}

export default Dashboard;
