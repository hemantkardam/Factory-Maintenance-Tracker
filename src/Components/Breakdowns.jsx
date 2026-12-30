function Breakdowns({
  breakdowns,
  searchBreakdown,
  setSearchBreakdown,
  openCloseForm,
  deleteBreakdown,
}) {
  return (
    <div className="p-6">
      <input
        className="border rounded-lg px-3 py-2 w-full max-w-md mb-4"
        value={searchBreakdown}
        onChange={(e) => setSearchBreakdown(e.target.value)}
        placeholder="Search by machine or problem"
      />
      {breakdowns.length === 0 && (
        <p className="text-gray-500 text-center mt-6">
          No Breakdowns yet. Add one from the Add Breakdowns Tab.
        </p>
      )}
      <ul>
        {breakdowns
          .filter(
            (record) =>
              record.machine
                .toLowerCase()
                .includes(searchBreakdown.toLowerCase()) ||
              record.problem
                .toLowerCase()
                .includes(searchBreakdown.toLowerCase()),
          )
          .map((record, index) => (
            <div key={index} className="bg-white border rounded-xl p-4 mb-3">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="font-bold">{record.machine}</h3>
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
              <div className="flex gap-3 mt-3">
                {record.status === 'Pending' && (
                  <button
                    className="bg-gray-100 px-3 py-1 rounded-lg text-sm"
                    onClick={() => openCloseForm(record.id)}
                  >
                    Close Breakdowns
                  </button>
                )}
                <button
                  className="text-red-600 text-sm"
                  onClick={() => deleteBreakdown(record.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
      </ul>
    </div>
  );
}

export default Breakdowns;
