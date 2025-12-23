import { useEffect, useState } from "react";
import api from "./api/api";
import ExpenseList from "./components/ExpenseList";

function App() {
  const [expenses, setExpenses] = useState([]);

  // DAILY
  const [dailyDate, setDailyDate] = useState("");
  const [dailyTotal, setDailyTotal] = useState(null);

  // MONTHLY
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [monthlyTotal, setMonthlyTotal] = useState(null);

  // YEARLY
  const [yearOnly, setYearOnly] = useState("");
  const [yearlyTotal, setYearlyTotal] = useState(null);

  // FETCH ALL EXPENSES
  const fetchExpenses = async () => {
    const res = await api.get("/expenses");
    setExpenses(res.data);
  };

  // DAILY API
  const fetchDailyTotal = async () => {
    if (!dailyDate) return;
    const res = await api.get("/expenses/daily", {
      params: { date: dailyDate }
    });
    setDailyTotal(res.data.total);
  };

  // MONTHLY API
  const fetchMonthlyTotal = async () => {
    if (!month || !year) return;
    const res = await api.get("/expenses/monthly", {
      params: { month, year }
    });
    setMonthlyTotal(res.data.total);
  };

  // YEARLY API
  const fetchYearlyTotal = async () => {
    if (!yearOnly) return;
    const res = await api.get("/expenses/yearly", {
      params: { year: yearOnly }
    });
    setYearlyTotal(res.data.total);
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Expense Tracker</h1>

      {/* DAILY */}
      <h3>Daily Expense</h3>
      <input
        type="date"
        value={dailyDate}
        onChange={e => setDailyDate(e.target.value)}
      />
      <button onClick={fetchDailyTotal}>Check</button>
      {dailyTotal !== null && <p>₹ {dailyTotal}</p>}

      <hr />

      {/* MONTHLY */}
      <h3>Monthly Expense</h3>
      <input
        type="number"
        placeholder="Month (1-12)"
        value={month}
        onChange={e => setMonth(e.target.value)}
      />
      <input
        type="number"
        placeholder="Year (2025)"
        value={year}
        onChange={e => setYear(e.target.value)}
      />
      <button onClick={fetchMonthlyTotal}>Check</button>
      {monthlyTotal !== null && <p>₹ {monthlyTotal}</p>}

      <hr />

      {/* YEARLY */}
      <h3>Yearly Expense</h3>
      <input
        type="number"
        placeholder="Year (2025)"
        value={yearOnly}
        onChange={e => setYearOnly(e.target.value)}
      />
      <button onClick={fetchYearlyTotal}>Check</button>
      {yearlyTotal !== null && <p>₹ {yearlyTotal}</p>}

      <hr />

      
      <ExpenseList expenses={expenses} refresh={fetchExpenses} />

    </div>
  );
}

export default App;
