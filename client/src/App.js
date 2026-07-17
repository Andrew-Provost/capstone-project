import './App.css';

function App() {
  const features = [
    "Profit factor tracking",
    "Risk-to-reward tracking",
    "Win percentage tracking",
    "Win streak and loss streak tracking",
    "Daily P&L calendar",
    "Green/red winning and losing day view",
    "Daily trading notes",
    "Strategy performance tracking",
    "Win percentage by strategy",
    "Reports and performance charts",
    "Automatic prop firm trade syncing"
  ];

  const stats = [
    {
      label: "Net P&L",
      value: "$10,243"
    },
    {
      label: "Win Rate",
      value: "68.9%"
    },
    {
      label: "Profit Factor",
      value: "1.45"
    },
    {
      label: "Current Streak",
      value: "2 Wins"
    }
  ];

  return (
    <div className="App">
      <header className="hero">
        <h1>PropTrack Journal</h1>
        <p>All-in-one trade journaling for futures and prop firm traders.</p>
      </header>

      <main>
        <section className="service-section">
          <h2>All-In-One Prop Firm Trade Journal</h2>

          <div className="service-card">
            <h3>Everything You Need To Review Your Trading</h3>
            <p>
              Track your trades, measure your performance, monitor prop firm rules,
              review daily notes, and improve your strategies in one dashboard.
            </p>

            <p className="price">$29/month</p>

            <h4>Included Features</h4>

            <ul className="feature-list">
              {features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="preview-section">
          <h2>Dashboard Preview</h2>

          <div className="stats-container">
            {stats.map((stat) => (
              <div className="stat-card" key={stat.label}>
                <p>{stat.label}</p>
                <h3>{stat.value}</h3>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;