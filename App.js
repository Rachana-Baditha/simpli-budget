import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, SafeAreaViewBase, TextInput, Button, FlatList, Item } from 'react-native';
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';
import React, {useState, useEffect} from 'react';
import BudgetInput from './components/BudgetInput';
import TransactionList from './components/TransactionList';

export default function App() {

    const [allTransactions, setAllTransactions] = useState([]) 
    const [spenditure, setSpenditure] = useState(0)
    const TOTAL_BUDGET = 1600

    useEffect(
      () => setSpenditure( allTransactions.reduce((acc, curr) => acc + parseFloat((curr.spend * curr.split).toFixed(2)) ,0)),
      [allTransactions]
    )

    return (
      <SafeAreaProvider>
        <SafeAreaView style={styles.app}>
          <Text>{spenditure} / {TOTAL_BUDGET}</Text> {/* TODO: Move to separate component */}
          <BudgetInput allTransactions={allTransactions} setAllTransactions={setAllTransactions}/>
          <TransactionList allTransactions={allTransactions} setAllTransactions={setAllTransactions}/>
        </SafeAreaView>
      </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  app: {
    alignItems: 'center',
    // justifyContent: 'center',
  },
  header: {
    flexDirection: 'row',
    alignContent: 'space-evenly'
  },
  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
  },
});
