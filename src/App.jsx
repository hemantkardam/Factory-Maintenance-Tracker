import './App.css';
import { useState } from 'react';
import { useEffect } from 'react';
function App() {
  const [page, setPage] = useState('machines');
  const [selectedMachinePage, setSelectedMachinePage] = useState('');
  const [machines, setMachines] = useState(() => {
    const saved = localStorage.getItem('machines');
    return saved
      ? JSON.parse(saved)
      : ['CNC', 'VMC', 'HYDRAULIC PRESS', 'WELDING MACHINE'];
  });
  const [searchMachine, setSearchMachine] = useState('');
  const [searchBreakdown, setSearchBreakdown] = useState('');

  const [newMachine, setNewMachine] = useState('');
  const [breakdowns, setBreakdwons] = useState(() => {
    const saved = localStorage.getItem('breakdowns');
    return saved ? JSON.parse(saved) : [];
  });
  const [selectedMachine, setSelectedMachine] = useState('');
  const [problem, setProblem] = useState('');
  useEffect(() => {
    localStorage.setItem('machines', JSON.stringify(machines));
  }, [machines]);
  const [solution, setSolution] = useState('');
  useEffect(() => {
    localStorage.setItem('breakdowns', JSON.stringify(breakdowns));
  }, [breakdowns]);
  function addMachine() {
    if (newMachine.trim() === '') return;
    setMachines([...machines, newMachine]);
    setNewMachine('');
  }
  function deleteMachine(machineToDelete) {
    setMachines(machines.filter((machine) => machine !== machineToDelete));
  }
  function toggleStatus(indexToToggle) {
    const record = breakdowns[indexToToggle];
    if (record.status === 'Pending' && !record.solution) {
      const solutionText = prompt('Enter solution Before marking done');
      if (!solutionText || solutionText.trim() === '') {
        alert('Solution is required to mark done');
        return;
      }
      setBreakdwons(
        breakdowns.map((item, index) =>
          index === indexToToggle
            ? {
                ...item,
                status: 'Done',
                solution: solutionText,
              }
            : item,
        ),
      );
      return;
    }
    setBreakdwons(
      breakdowns.map((item, index) =>
        index === indexToToggle
          ? { ...item, status: item.status === 'Done' ? 'Pending' : 'Done' }
          : item,
      ),
    );
  }
  function addBreakdown() {
    if (selectedMachine === '' || problem.trim() === '') return;
    const record = {
      machine: selectedMachine,
      problem: problem,
      date: new Date().toLocaleDateString(),
      status: 'Pending',
      solution: solution,
    };
    setBreakdwons([...breakdowns, record]);
    setProblem('');
    setSolution('');
  }
  function deleteBreakdown(indexToDelete) {
    setBreakdwons(
      breakdowns.filter((record, index) => index !== indexToDelete),
    );
  }

  return (
    <>
      <header className="bg-blue-900 text-white px-6 py-4 flex flex-wrap gap-2 justify-between items-center">
        <h1 className="text-3xl font-bold text-blue-800">
          Factory Maintenance Tracker
        </h1>
        <p className="text-sm">
          {' '}
          Machines: {machines.length} || Pending:{' '}
          {breakdowns.filter((r) => r.status === 'Pending').length}
        </p>
      </header>
      <nav className="bg-white flex  flex-wrap gap-2 px-4 py-3 border-b">
        <button
          onClick={() => setPage('machines')}
          className={
            page === 'machines'
              ? 'bg-blue-600 text-white px-4 py-2 rounded-lg font-bold'
              : 'bg-gray-100 px-4 py-2 rounded-lg'
          }
        >
          Machines
        </button>
        <button
          onClick={() => setPage('breakdowns')}
          className={
            page === 'breakdowns'
              ? 'bg-blue-600 text-white px-4 py-2 rounded-lg font-bold'
              : 'bg-gray-100 px-4 py-2 rounded-lg'
          }
        >
          Breakdowns
        </button>
        <button
          onClick={() => setPage('add')}
          className={
            page === 'add'
              ? 'bg-blue-600 text-white px-4 py-2 rounded-lg font-bold'
              : 'bg-gray-100 px-4 py-2 rounded-lg'
          }
        >
          Add Breakdown
        </button>
        <button
          onClick={() => {
            setPage('dashboard');
          }}
          className={
            page === 'dashboard'
              ? 'bg-blue-600 text-white px-4 py-2 rounded-lg font-bold'
              : 'bg-gray-100 px-4 py-2 rounded-lg'
          }
        >
          Dashboard
        </button>
      </nav>
      {page === 'machines' && (
        <div className="p-6">
          <div className="flex flex-wrap gap-3">
            <input
              className="border rounded-lg px-3 py-2 mr-2"
              value={newMachine}
              onChange={(e) => setNewMachine(e.target.value)}
              placeholder="Enter machine name"
            />
            <input
              className="border rounded-lg px-3 py-2 mr-2"
              value={searchMachine}
              onChange={(e) => setSearchMachine(e.target.value)}
              placeholder="Search Machine "
            />
            <button
              className="bg-blue-600 text-white px-4 py-2 rounded-lg"
              onClick={addMachine}
            >
              Add Machine
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
            {machines
              .filter((machine) =>
                machine.toLowerCase().includes(searchMachine.toLowerCase()),
              )
              .map((machine) => (
                <div
                  key={machine}
                  className="bg-white border rounded-xl p-5 shadow-sm"
                >
                  <h3 className="font-bold text-lg ">{machine}</h3>
                  <p className="text-sm text-gray-500">
                    {' '}
                    Breakdowns:{' '}
                    {breakdowns.filter((r) => r.machine === machine).length}
                  </p>
                  <button
                    onClick={() => deleteMachine(machine)}
                    className="text-red-600 text-sm mt-3"
                  >
                    Delete
                  </button>
                </div>
              ))}
          </div>
        </div>
      )}

      {page === 'add' && (
        <div className="p-6">
          <div className="bg-white border rounded-xl p-6 max-w-lg flex flex-col gap-3">
            <h2 className="font-bold text-lg">Add Breakdowns</h2>
            <select
              className="border rounded-lg px-3 py-2"
              value={selectedMachine}
              onChange={(e) => setSelectedMachine(e.target.value)}
            >
              <option value="">Select Machine</option>
              {machines.map((machine) => (
                <option key={machine} value={machine}>
                  {machine}
                </option>
              ))}
            </select>
            <input
              className="border rounded-lg px-3 py-2"
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
              placeholder="Write Machine problem"
            />
            <input
              className="border rounded-lg px-3 py-2"
              value={solution}
              onChange={(e) => setSolution(e.target.value)}
              placeholder="Enter the solution of its problem"
            />
            <button
              onClick={addBreakdown}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg cursor-pointer"
            >
              Add Breakdown
            </button>
          </div>
        </div>
      )}

      {page === 'breakdowns' && (
        <div className="p-6">
          <input
            className="border rounded-lg px-3 py-2 w-full max-w-md mb-4"
            value={searchBreakdown}
            onChange={(e) => setSearchBreakdown(e.target.value)}
            placeholder="Enter breakdown details like Machine name or Problem"
          />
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
                <div
                  key={index}
                  className="bg-white border rounded-xl p-4 mb-3"
                >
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
                    <button
                      className="bg-gray-100 px-3 py-1 rounded-lg text-sm"
                      onClick={() => toggleStatus(index)}
                    >
                      {record.status === 'Done' ? 'Mark Pending' : 'Mark Done'}
                    </button>
                    <button
                      className="text-red-600 text-sm"
                      onClick={() => deleteBreakdown(index)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
          </ul>
        </div>
      )}

      {page === 'dashboard' && (
        <div className="p-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border rounded-xl p-5 text-center">
              <p className="text-3xl font-bold">{machines.length}</p>
              <p className="text-sm text-gray-500">Total Machines</p>
            </div>
            <div className="bg-white border rounded-xl p-5 text-center">
              <p className="text-3xl font-bold">{breakdowns.length}</p>
              <p className="text-sm text-gray-500">Total Breakdowns</p>
            </div>
            <div className="bg-white border rounded-xl p-5 text-center">
              <p className="text-3xl font-bold text-red-600">
                {breakdowns.filter((r) => r.status === 'Pending').length}
              </p>
              <p className="text-sm text-gray-500">Pending</p>
            </div>
            <div className="bg-white border rounded-xl p-5 text-center">
              <p className="text-3xl font-bold text-green-600">
                {breakdowns.filter((r) => r.status === 'Done').length}
              </p>
              <p className="text-sm text-gray-500">Done</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
export default App;
