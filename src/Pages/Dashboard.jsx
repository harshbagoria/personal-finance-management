import StatCard from "../components/StatCard";

const Dashboard = () => {
  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-6">Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Total Income" value="₹50,000" />
        <StatCard title="Total Expense" value="₹30,000" />
        <StatCard title="Savings" value="₹20,000" />
      </div>
    </div>
  );
};

export default Dashboard;
