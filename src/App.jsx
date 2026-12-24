import './App.css';
import { useState } from 'react';
import { useEffect } from 'react';
function App() {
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
      <h1>Factory Maintenance Tracker</h1>
      <p>Track Machines and their Breakdown Records</p>
      <p>
        Total Machines :{machines.length} || Total Breakdowns:{' '}
        {breakdowns.length}
      </p>
      <input
        value={newMachine}
        onChange={(e) => setNewMachine(e.target.value)}
        placeholder="Enter machine name"
      />
      <button onClick={addMachine}>Add Machine</button>
      <ul>
        {machines
          .filter((machine) =>
            machine.toLowerCase().includes(searchMachine.toLowerCase()),
          )
          .map((machine) => (
            <li key={machine}>
              {machine}
              <button onClick={() => deleteMachine(machine)}>Delete</button>
            </li>
          ))}
      </ul>

      <h2>Breakdown Record</h2>
      <select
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
        value={problem}
        onChange={(e) => setProblem(e.target.value)}
        placeholder="Write Machine problem"
      />
      <input
        value={solution}
        onChange={(e) => setSolution(e.target.value)}
        placeholder="Enter the solution of its problem"
      />
      <button onClick={addBreakdown}>Add Breakdown</button>
      <input
        value={searchMachine}
        onChange={(e) => setSearchMachine(e.target.value)}
        placeholder="Search Machine "
      />

      <input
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
            <li key={index}>
              {record.date} - {record.machine}: {record.problem}
              <span
                style={{ color: record.status === 'Done' ? 'green' : 'red' }}
              >
                {record.status}
              </span>
              {record.solution && <span>Solution: {record.solution}</span>}
              <button onClick={() => toggleStatus(index)}>
                {record.status === 'Done' ? 'Mark Pending' : 'Mark Done'}
              </button>
              <button onClick={() => deleteBreakdown(index)}>Delete</button>
            </li>
          ))}
      </ul>
    </>
  );
}
export default App;
