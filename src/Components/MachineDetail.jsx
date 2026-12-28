function MachineDetail({ machine, breakdowns, setSelectedMachine }) {
  const machineBreakdowns = breakdowns.filter(
    (b) => b.machine === machine.name,
  );
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <button
        onClick={() => setSelectedMachine(null)}
        className="text-blue-600 font-medium mb-4 cursor-grab"
      >
        Back to Machines
      </button>
      <div className="bg-white border rounded-xl p-5 shadow-sm cursor-pointer">
        <h2 className="text-2xl font-bold">{machine.name}</h2>
        {machine.location && (
          <p className="text-sm text-gray-600 mt-1">
            Location:{machine.location}
          </p>
        )}
        {machine.type && (
          <p className="text-sm text-gray-600 mt-1">Type: {machine.type}</p>
        )}
        {machine.company && (
          <p className="text-sm text-gray-600 ">Company: {machine.company}</p>
        )}
        <p className="text-sm text-gray-500 mt-2">
          Total Breakdowns: {machineBreakdowns.length}
        </p>
      </div>
    </div>
  );
}

export default MachineDetail;
