import './App.css';
import { useState } from 'react';
import { useEffect } from 'react';
import Dashboard from './Components/Dashboard';
import Breakdowns from './Components/Breakdowns';
import AddBreakdown from './Components/AddBreakdown';
import Home from './Components/Home';
import MachineDetail from './Components/MachineDetail';
function App() {
  const [plant, setPlant] = useState('');
  const [startTime, setStartTime] = useState('');
  const [breakdownDate, setBreakdownDate] = useState('');
  const [endTime, setEndTime] = useState('');
  const [problemType, setProblemType] = useState('');
  const [page, setPage] = useState('machines');
  const [selectedMachinePage, setSelectedMachinePage] = useState('');
  const [closingIndex, setClosingIndex] = useState(null);
  const [closeForm, setCloseForm] = useState({
    endTime: '',
    solution: '',
    problemType: '',
  });
  const [showForm, setShowForm] = useState(false);
  const [machineForm, setMachineForm] = useState({
    name: '',
    location: '',
    type: '',
    company: '',
  });
  const [formError, setFormError] = useState('');
  const [machines, setMachines] = useState(() => {
    const saved = localStorage.getItem('machines');
    const list = saved
      ? JSON.parse(saved)
      : ['CNC', 'VMC', 'HYDRAULIC PRESS', 'WELDING MACHINE'];
    return list.map((m) =>
      typeof m === 'string'
        ? { name: m, location: '', type: '', company: '' }
        : m,
    );
  });
  const [searchMachine, setSearchMachine] = useState('');
  const [searchBreakdown, setSearchBreakdown] = useState('');

  const [breakdowns, setBreakdowns] = useState(() => {
    const saved = localStorage.getItem('breakdowns');
    return saved ? JSON.parse(saved) : [];
  });
  const [selectedMachine, setSelectedMachine] = useState(null);
  const [breakdownMachine, setBreakdownMachine] = useState('');
  const [problem, setProblem] = useState('');
  useEffect(() => {
    localStorage.setItem('machines', JSON.stringify(machines));
  }, [machines]);
  const [solution, setSolution] = useState('');
  useEffect(() => {
    localStorage.setItem('breakdowns', JSON.stringify(breakdowns));
  }, [breakdowns]);
  function addMachine() {
    if (machineForm.name.trim() === '') {
      setFormError('Machine name is required.');
      return;
    }
    setMachines([
      ...machines,
      { ...machineForm, name: machineForm.name.trim() },
    ]);
    setMachineForm({ name: '', location: '', type: '', company: '' });
    setFormError('');
    setShowForm(false);
  }
  function deleteMachine(machineToDelete) {
    setMachines(machines.filter((machine) => machine.name !== machineToDelete));
  }

  function openCloseForm(index) {
    const record = breakdowns[index];
    if (record.status === 'Done') return;
    setCloseForm({
      endTime: record.endTime || '',
      solution: record.solution || '',
      problemType: record.problemType || '',
    });
    setClosingIndex(index);
  }
  function submitCloseForm(e) {
    e.preventDefault();
    setBreakdowns(
      breakdowns.map((item, index) =>
        index === closingIndex
          ? { ...item, ...closeForm, status: 'Done' }
          : item,
      ),
    );
    setClosingIndex(null);
  }
  function addBreakdown() {
    if (
      breakdownMachine === '' ||
      problem.trim() === '' ||
      plant === '' ||
      startTime === '' ||
      breakdownDate === ''
    ) {
      return;
    }
    const closing =
      endTime !== '' || solution.trim() !== '' || problemType !== '';

    if (
      closing &&
      (endTime === '' || solution.trim() === '' || problemType === '')
    ) {
      alert('End time, Problem type and solution must be filled together');
      return;
    }
    const record = {
      plant: plant,
      machine: breakdownMachine,
      problem: problem,
      date: breakdownDate,
      startTime: startTime,
      endTime: endTime,
      status: endTime ? 'Done' : 'Pending',
      solution: solution,
      problemType: problemType,
    };

    setBreakdowns([...breakdowns, record]);
    setProblem('');
    setSolution('');
    setBreakdownMachine('');
    setPlant('');
    setStartTime('');
    setBreakdownDate('');
    setEndTime('');
    setProblemType('');
  }
  function deleteBreakdown(indexToDelete) {
    setBreakdowns(
      breakdowns.filter((record, index) => index !== indexToDelete),
    );
  }

  return (
    <>
      <header className="bg-blue-900 text-white px-6 py-4 flex flex-wrap gap-2 justify-between items-center">
        <h1 className="text-3xl font-bold text-white">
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
      {page === 'machines' && !selectedMachine && (
        <Home
          machines={machines}
          breakdowns={breakdowns}
          searchMachine={searchMachine}
          setSearchMachine={setSearchMachine}
          deleteMachine={deleteMachine}
          showForm={showForm}
          setShowForm={setShowForm}
          machineForm={machineForm}
          setMachineForm={setMachineForm}
          formError={formError}
          setFormError={setFormError}
          addMachine={addMachine}
          setSelectedMachine={setSelectedMachine}
        />
      )}

      {page === 'machines' && selectedMachine && (
        <MachineDetail
          machine={selectedMachine}
          breakdowns={breakdowns}
          setSelectedMachine={setSelectedMachine}
        />
      )}

      {page === 'add' && (
        <AddBreakdown
          machines={machines}
          selectedMachine={breakdownMachine}
          setSelectedMachine={setBreakdownMachine}
          problem={problem}
          setProblem={setProblem}
          solution={solution}
          setSolution={setSolution}
          addBreakdown={addBreakdown}
          plant={plant}
          setPlant={setPlant}
          startTime={startTime}
          setStartTime={setStartTime}
          breakdownDate={breakdownDate}
          setBreakdownDate={setBreakdownDate}
          endTime={endTime}
          setEndTime={setEndTime}
          problemType={problemType}
          setProblemType={setProblemType}
        />
      )}

      {page === 'breakdowns' && (
        <Breakdowns
          breakdowns={breakdowns}
          searchBreakdown={searchBreakdown}
          setSearchBreakdown={setSearchBreakdown}
          openCloseForm={openCloseForm}
          deleteBreakdown={deleteBreakdown}
        />
      )}

      {page === 'dashboard' && (
        <Dashboard machines={machines} breakdowns={breakdowns} />
      )}

      {closingIndex !== null && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <form
            onSubmit={submitCloseForm}
            className="bg-white rounded-xl p-6 w-full max-w-md"
          >
            <h2 className="text-xl font-bold mb-4">Close Breakdown</h2>
            <label className="block text-sm font-bold mb-1">End Time</label>
            <input
              type="time"
              required
              className="border rounded-lg px-3 py-2 w-full mb-3"
              value={closeForm.endTime}
              onChange={(e) =>
                setCloseForm({ ...closeForm, endTime: e.target.value })
              }
            />
            <label className="block text-sm font-bold mb-1">Solution</label>
            <input
              type="text"
              required
              className="border rounded-lg px-3 py-2 w-full mb-3"
              value={closeForm.solution}
              onChange={(e) =>
                setCloseForm({ ...closeForm, solution: e.target.value })
              }
            />
            <label className="block text-sm font-bold mb-1">Problem Type</label>
            <select
              required
              className="border rounded-lg px-3 py-2 w-full mb-4"
              value={closeForm.problemType}
              onChange={(e) =>
                setCloseForm({ ...closeForm, problemType: e.target.value })
              }
            >
              <option value="">Select problem type</option>
              <option value="Electrical">Electrical</option>
              <option value="Mechanical">Mechanical</option>
              <option value="Service">Service</option>
              <option value="Other">Other</option>
            </select>
            <div className="flex gap-3">
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold"
              >
                Mark Done
              </button>
              <button
                type="button"
                onClick={() => setClosingIndex(null)}
                className="bg-gray-100 px-4 py-2 rounded-lg"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
export default App;
