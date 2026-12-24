import { useState } from 'react';

function Practice() {
  const [machine, setMachine] = useState('');
  const [machineList, setMachineList] = useState(['CNC', 'VMC']);

  function addMachine() {
    if (machine.trim() === '') return;
    setMachineList([...machineList, machine]);
    setMachine('');
  }
  function deleteMachine(machine) {
    setMachineList(machineList.filter((e) => e !== machine));
  }

  return (
    <>
      <h1>Hello</h1>
      <input
        value={machine}
        onChange={(e) => setMachine(e.target.value)}
        placeholder="Enter Machine Name"
      />
      <button onClick={addMachine}>Add Machine</button>

      <ul>
        {machineList.map((machine) => (
          <li key={machine}>
            {machine}
            <button onClick={() => deleteMachine(machine)}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  );
}

export default Practice;
