function StatusDisplay({ status }) {
  // function to choose dynamically choose the color based on the status of the ticket
  const getColor = () => {
    let color = "bg-slate-700";
    switch (status) {
      case "done":
        color = "bg-green-200";
        return color;
      case "started":
        color = "bg-yellow-200";
        return color;
      case "not started":
        color = "bg-red-200";
        return color;
    }
    return color;
  };
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-xs font-semibold text-gray-700 ${getColor()}`}
    >
      {status}
    </span>
  );
}

export default StatusDisplay;
