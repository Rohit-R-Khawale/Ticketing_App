import { FaTicket } from "react-icons/fa6";
import { FaHome } from "react-icons/fa";
import Link from "next/link";
function Nav() {
  return (
    <nav className="bg-white text-[#001829] flex justify-between px-4">
      <div className=" flex items-center space-x-4 ">
        {/* Home Page Navigation */}
        <Link href="/">
          <FaHome className="icon " />
        </Link>
        {/* ticket Page Navigation */}
        <Link href="/TicketPage/new">
          <FaTicket className="icon" />
        </Link>
      </div>
      <div className="">rohitrkhawale45@gmail.com</div>
    </nav>
  );
}

export default Nav;
