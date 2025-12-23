import api from "../api/api";

export default function ExpenseList({ expenses, refresh }) {
  if (!expenses.length) {
    return <p>No expenses found</p>;
  }

  const deleteExpense = async (id) => {
    const confirm = window.confirm("Delete this expense?");
    if (!confirm) return;

    await api.delete(`/expenses/${id}`);
    refresh(); // 🔥 re-fetch list
  };

  return (
    <table border="1" cellPadding="8">
      <thead>
        <tr>
          <th>Date</th>
          <th>Title</th>
          <th>Category</th>
          <th>Amount</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {expenses.map(exp => (
          <tr key={exp._id}>
            <td>{new Date(exp.date).toLocaleDateString()}</td>
            <td>{exp.title}</td>
            <td>{exp.category}</td>
            <td>₹{exp.amount}</td>
            <td>
              <button
                style={{ color: "red" }}
                onClick={() => deleteExpense(exp._id)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
