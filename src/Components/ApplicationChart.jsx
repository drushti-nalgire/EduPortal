import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

function ApplicationChart({ applications = [] }) {
  const data = [
    {
      name: 'Submitted',
      value: applications.filter(
        (app) => app.status === 'Submitted'
      ).length
    },
    {
      name: 'Selected',
      value: applications.filter(
        (app) => app.status === 'Selected'
      ).length
    },
    {
      name: 'Rejected',
      value: applications.filter(
        (app) => app.status === 'Rejected'
      ).length
    }
  ];

  const COLORS = ['#3975bd', '#26945b', '#d9534f'];

  return (
    <section className="application-chart">
      <div className="chart-header">
        <h2>Internship Application Analytics</h2>
        <p>Overview of submitted, selected and rejected applications.</p>
      </div>

      {applications.length === 0 ? (
        <p className="chart-empty">
          No applications available for the chart yet.
        </p>
      ) : (
        <ResponsiveContainer width="100%" height={320}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={105}
              label
            >
              {data.map((entry, index) => (
                <Cell
                  key={entry.name}
                  fill={COLORS[index]}
                />
              ))}
            </Pie>

            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      )}
    </section>
  );
}

export default ApplicationChart;