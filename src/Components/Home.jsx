function Home({
  machines,
  breakdowns,
  searchMachine,
  setSearchMachine,
  deleteMachine,
  showForm,
  setShowForm,
  machineForm,
  setMachineForm,
  formError,
  setFormError,
  addMachine,
  setSelectedMachine,
}) {
  return (
    <div className="p-6">
      <input
        className="border rounded-lg px-4 py-2 w-full max-w-md bg-white"
        value={searchMachine}
        onChange={(e) => setSearchMachine(e.target.value)}
        placeholder="Search machine..."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        {machines
          .filter((machine) =>
            machine.name.toLowerCase().includes(searchMachine.toLowerCase()),
          )
          .map((machine) => (
            <div
              key={machine.name}
              className="bg-white border rounded-xl p-5 shadow-sm cursor-pointer"
              onClick={() => setSelectedMachine(machine)}
            >
              <h3 className="font-bold text-lg">{machine.name}</h3>
              {machine.location && (
                <p className="text-sm text-gray-600 mt-1">
                  Location: {machine.location}
                </p>
              )}
              {machine.type && (
                <p className="text-sm text-gray-600">Type: {machine.type}</p>
              )}
              {machine.company && (
                <p className="text-sm text-gray-600">
                  Company: {machine.company}
                </p>
              )}
              <p className="text-sm text-gray-500 mt-2">
                Breakdowns:{' '}
                {breakdowns.filter((r) => r.machine === machine.name).length}
              </p>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  deleteMachine(machine.name);
                }}
                className="text-red-600 text-sm mt-3"
              >
                Delete
              </button>
            </div>
          ))}
      </div>

      <button
        onClick={() => setShowForm(true)}
        title="Add Machine"
        className="fixed bottom-6 right-6 z-40 bg-blue-600 text-white w-14 h-14 rounded-full text-3xl leading-none shadow-lg hover:bg-blue-700 flex items-center justify-center"
      >
        +
      </button>

      {showForm && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
          onClick={() => setShowForm(false)}
        >
          <div
            className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-lg font-bold mb-4">Add Machine</h2>

            <label className="block text-sm font-medium mb-1">
              Machine Name <span className="text-red-500">*</span>
            </label>
            <input
              className="border rounded-lg px-3 py-2 w-full"
              value={machineForm.name}
              onChange={(e) =>
                setMachineForm({ ...machineForm, name: e.target.value })
              }
              placeholder="e.g. CNC"
            />
            {formError && (
              <p className="text-red-500 text-xs mt-1">{formError}</p>
            )}

            <label className="block text-sm font-medium mt-3 mb-1">
              Plant
              <span className="text-gray-400 font-normal">(optional)</span>
            </label>
            <select
              className="border rounded-lg px-3 py-2 w-full"
              value={machineForm.location}
              onChange={(e) =>
                setMachineForm({ ...machineForm, location: e.target.value })
              }
            >
              <option value="">Select Plant</option>
              <option value="AgriPart">AgriPart</option>
              <option value="Implement">Implement</option>
              <option value="PaintShop">Paint Shop</option>
              <option value="Utility">Utility</option>
            </select>
            <label className="block text-sm font-medium mt-3 mb-1">
              Machine Type{' '}
              <span className="text-gray-400 font-normal">(optional)</span>
            </label>
            <input
              className="border rounded-lg px-3 py-2 w-full"
              value={machineForm.type}
              onChange={(e) =>
                setMachineForm({ ...machineForm, type: e.target.value })
              }
              placeholder="e.g. Hydraulic, Welding"
            />

            <label className="block text-sm font-medium mt-3 mb-1">
              Company{' '}
              <span className="text-gray-400 font-normal">(optional)</span>
            </label>
            <input
              className="border rounded-lg px-3 py-2 w-full"
              value={machineForm.company}
              onChange={(e) =>
                setMachineForm({ ...machineForm, company: e.target.value })
              }
              placeholder="e.g. Gefran"
            />

            <div className="flex justify-end gap-2 mt-5">
              <button
                onClick={() => setShowForm(false)}
                className="px-4 py-2 rounded-lg bg-gray-100 font-medium"
              >
                Cancel
              </button>
              <button
                onClick={addMachine}
                className="px-5 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700"
              >
                Save Machine
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
