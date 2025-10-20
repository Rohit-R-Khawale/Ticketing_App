"use Client";
import { FaX } from "react-icons/fa6";
function DeleteBlock({id}) {
    const deleteTicket=async()=>{
        const res=await fetch(`http://localhost:3000/api/Tickets/${id}`,{
            method:"DELETE"

        });
        if(res.ok){
            console.log("Ticket Deleted");
            alert("Ticket Deleted Successfully");
            window.location.reload();
        }else{
            console.log("Error Deleting Ticket");
        }
        
    }
    return (
        <div>
            <FaX className="text-xl text-red-700 hover:cursor-pointer hover:text-red-200" onClick={deleteTicket}/>
        </div>
    );
}

export default DeleteBlock;