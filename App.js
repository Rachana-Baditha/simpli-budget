import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  SafeAreaViewBase,
  TextInput,
  Button,
  FlatList,
  Item,
} from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import React, { useState, useEffect } from "react";
import BudgetInput from "./components/BudgetInput";
import TransactionList from "./components/TransactionList";
import Header from "./components/Header";
import BudgetDisplay from "./components/BudgetDisplay";

export default function App() {
  const [allTransactions, setAllTransactions] = useState([]);
  const [spenditure, setSpenditure] = useState(0);

  const TOTAL_BUDGET = 1600;
  const BASE_CURRENCY = "USD";
  const FOREIGN_CURRENCY = "EUR";
  const FOREIGN_TO_BASE = 1.18;

  const [defaultCurrency, setDefaultCurrency] = useState(BASE_CURRENCY);

  useEffect(
    () =>
      setSpenditure(
        allTransactions.reduce(
          (acc, curr) =>
            acc +
            parseFloat(
              (
                curr.spend *
                curr.split *
                (curr.currency === FOREIGN_CURRENCY ? 1.18 : 1)
              ).toFixed(2)
            ),
          0
        )
      ),
    [allTransactions]
  );

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.app}>
        <Header
          defaultCurrency={defaultCurrency}
          setDefaultCurrency={setDefaultCurrency}
          BASE_CURRENCY={BASE_CURRENCY}
          FOREIGN_CURRENCY={FOREIGN_CURRENCY}
        />
        <BudgetDisplay spenditure={spenditure} totalBudget={TOTAL_BUDGET} />
        <BudgetInput
          allTransactions={allTransactions}
          setAllTransactions={setAllTransactions}
          defaultCurrency={defaultCurrency}
        />
        <TransactionList
          allTransactions={allTransactions}
          setAllTransactions={setAllTransactions}
          BASE_CURRENCY={BASE_CURRENCY}
          FOREIGN_CURRENCY={FOREIGN_CURRENCY}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  app: {
    alignItems: "center",
    width: "100%",
    backgroundColor: "#fff",
  },
});
