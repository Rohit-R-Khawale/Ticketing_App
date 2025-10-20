import TicketForm from "@/app/(components)/TicketForm";


const getTicketById=async(id)=>{
    try{
        // console.log("Fetching ticket with ID:", id);
        const res = await fetch("http://localhost:3000/api/Tickets/"+id,{
            cache:"no-store"
        })
        return res.json();
    }catch(error){
        console.log("Error fetching ticket by ID:", error);
    }
}

async function TicketPage({params}) {
    const EDITMODE = (await params.id)==="new"?false:true;
    // console.log("EDITMODE: "+ EDITMODE);
    let updateTicketData ={};
    if(EDITMODE){
        updateTicketData=await getTicketById( params.id);
        updateTicketData = updateTicketData.foundTicket;
    }else{
        updateTicketData={
            _id:"new",
        };
    }
    
    
    return (
        <div>
            <TicketForm ticket={updateTicketData}/>
        </div>
    );
}

export default TicketPage;