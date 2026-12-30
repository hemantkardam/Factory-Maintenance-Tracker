function AddBreakdown({
  machines,
  selectedMachine,
  setSelectedMachine,
  problem,
  setProblem,
  solution,
  setSolution,
  addBreakdown,
  plant,
  setPlant,
  startTime,
  setStartTime,
  breakdownDate,
  setBreakdownDate,
  endTime,
  setEndTime,
  problemType,
  setProblemType,
}) {
  const closing =
    endTime !== '' || problemType !== '' || solution.trim() !== '';
  return (
    <div className="p-6">
      <form
        onSubmit={addBreakdown}
        className="bg-white border rounded-xl p-6 max-w-lg flex flex-col gap-3"
      >
        <h2 className="font-bold text-lg">Add Breakdowns</h2>
        <select
          required
          className="border rounded-lg px-3 py-2"
          value={plant}
          onChange={(e) => setPlant(e.target.value)}
        >
          <option value="">Select Plant</option>
          <option value="AgriPart">AgriPart</option>
          <option value="Implement">Implement</option>
          <option value="PaintShop">Paint Shop</option>
          <option value="Utility">Utility</option>
        </select>
        <select
          required
          className="border rounded-lg px-3 py-2"
          value={selectedMachine}
          onChange={(e) => setSelectedMachine(e.target.value)}
        >
          <option value="">Select Machine</option>
          {machines
            .filter((machine) => machine.location === plant)
            .map((machine) => (
              <option key={machine.name} value={machine.name}>
                {machine.name}
              </option>
            ))}
        </select>
        <input
          required
          type="date"
          className="border rounded-lg px-3 py-2"
          value={breakdownDate}
          onChange={(e) => setBreakdownDate(e.target.value)}
        />
        <input
          required
          type="time"
          className="border rounded-lg px-3 py-2"
          value={startTime}
          onChange={(e) => setStartTime(e.target.value)}
        />

        <input
          required
          className="border rounded-lg px-3 py-2"
          value={problem}
          onChange={(e) => setProblem(e.target.value)}
          placeholder="Write Machine problem"
        />
        <select
          required={closing}
          className="border rounded-lg px-3 py-2 "
          value={problemType}
          onChange={(e) => setProblemType(e.target.value)}
        >
          <option value="">Select Problem Type</option>
          <option value="Electrical">Electrical</option>
          <option value="Mechanical">Mechanical</option>
          <option value="Service">Service</option>
          <option value="Other">Other</option>
        </select>
        <input
          required={closing}
          className="border rounded-lg px-3 py-2"
          value={solution}
          onChange={(e) => setSolution(e.target.value)}
          placeholder="Enter the solution of its problem"
        />
        <input
          required={closing}
          type="time"
          className="border rounded-lg px-3 py-2"
          value={endTime}
          onChange={(e) => setEndTime(e.target.value)}
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg cursor-pointer"
        >
          Add Breakdown
        </button>
      </form>
    </div>
  );
}
export default AddBreakdown;
