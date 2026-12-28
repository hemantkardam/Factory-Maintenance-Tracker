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
      <h3 className="font-bold mt-6 mb-3">Breakdown History</h3>
      {machineBreakdowns.length === 0 ? (
        <p className="text-gray-500">No breakdowns for this machine yet.</p>
      ) : (
        machineBreakdowns.map((record, index) => (
          <div key={index} className="bg--white border rounded-xl p-4 mb-3">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={
                  record.status === 'Done'
                    ? 'inline-block bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-bold'
                    : 'inline-block bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs font-bold'
                }
              >
                {record.status}
              </span>
              <span className="text-sm text-gray-400 ml-auto">
                {record.date}
              </span>
            </div>
            <p className="mt-2">{record.problem}</p>
            {record.solution && (
              <p className="mt-1 text-sm text-gray-500">
                Solution: {record.solution}
              </p>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default MachineDetail;
