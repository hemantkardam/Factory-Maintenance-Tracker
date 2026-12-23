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
  function addBreakdown() {
    if (selectedMachine === '' || problem.trim() === '') return;
    const record = {
      machine: selectedMachine,
      problem: problem,
      date: new Date().toLocaleDateString(),
    };
    setBreakdwons([...breakdowns, record]);
    setProblem('');
  }
  function deleteBreakdown(indexToDelete) {
    setBreakdwons(
      breakdowns.filter((record, index) => index !== indexToDelete),
    );
  }
  return (
    <>
      <h1>Factory Maintenance Tracker</h1>
      <p>Machine breakdown and Maintenance record yha rkhenge</p>
      <p>
        Total Machines :{machines.length} || Total Breakdowns:{' '}
        {breakdowns.length}
      </p>
      <input
        value={newMachine}
        onChange={(e) => setNewMachine(e.target.value)}
        placeholder="Enter your machine name"
      />
      <button onClick={addMachine}>Add Machine</button>
      <ul>
        {machines.map((machine) => (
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
        <option value="">Choose Machine</option>
        {machines.map((machine) => (
          <option key={machine} value={machine}>
            {machine}
          </option>
        ))}
      </select>
      <input
        value={problem}
        onChange={(e) => setProblem(e.target.value)}
        placeholder="Problem Likho"
      />
      <button onClick={addBreakdown}>Add Breakdown</button>
      <ul>
        {breakdowns.map((record, index) => (
          <li key={index}>
            {record.date} - {record.machine}: {record.problem}
            <button onClick={() => deleteBreakdown(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  );
}
export default App;
