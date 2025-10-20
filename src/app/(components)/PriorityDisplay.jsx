import { FaFire } from "react-icons/fa";
function PriorityDisplay({ priority }) {
  return (
    <div className="flex align-baseline justify-start">
      <FaFire
        className={`pr-1 ${
          priority > 0 ? "text-red-600" : "text-slate-400"
        } text-xl`}
      />
      <FaFire
        className={`pr-1 ${
          priority > 1 ? "text-red-600" : "text-slate-400"
        } text-xl`}
      />
      <FaFire
        className={`pr-1 ${
          priority > 2 ? "text-red-600" : "text-slate-400"
        } text-xl`}
      />
      <FaFire
        className={`pr-1 ${
          priority > 3 ? "text-red-600" : "text-slate-400"
        } text-xl`}
      />
      <FaFire
        className={`pr-1 ${
          priority > 4 ? "text-red-600" : "text-slate-400"
        } text-xl`}
      />
    </div>
  );
}

export default PriorityDisplay;
