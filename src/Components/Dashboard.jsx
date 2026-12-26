function Dashboard({ machines, breakdowns }) {
  return (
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
  );
}

export default Dashboard;
