import { Helmet } from "react-helmet-async";
import AppRoutes from "./routes/AppRoutes.jsx";

export default function App() {
  return (
    <>
      <Helmet>
        <title>LABHA — Personal Finance & Expense Tracker</title>

        <meta
          name="description"
          content="Track income and expenses, manage budgets, monitor account balances, and understand your financial habits with LABHA."
        />

        <meta name="robots" content="index, follow" />

        <link rel="canonical" href="https://labha-money.vercel.app/" />
      </Helmet>

      <AppRoutes />
    </>
  );
}
