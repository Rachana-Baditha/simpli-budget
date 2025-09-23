import React, { useState } from "react";
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  Button,
  FlatList,
} from "react-native";

export default function TransactionList({
  allTransactions,
  setAllTransactions,
  BASE_CURRENCY,
  FOREIGN_CURRENCY,
}) {
  function printTransactions() {
    console.log(allTransactions);
  }

  function handleSplit(item) {
    setAllTransactions(
      allTransactions.map((val) =>
        val !== item ? val : { ...item, split: item.split == 1 ? 0.5 : 1 }
      )
    );
  }

  function handleDelete(item) {
    setAllTransactions(allTransactions.filter((val) => val !== item));
  }

  function handleConvert(item) {
    setAllTransactions(
      allTransactions.map((val) =>
        val !== item
          ? val
          : {
              ...item,
              currency:
                item.currency == FOREIGN_CURRENCY
                  ? BASE_CURRENCY
                  : FOREIGN_CURRENCY,
            }
      )
    );
  }

  const TransactionEntry = ({ item }) => (
    <View style={styles.transaction_entry}>
      <View style={styles.transaction_info}>
        <Text style={styles.reason}>{item.reason}</Text>
        <Text style={styles.spend}>{item.spend + " " + item.currency}</Text>
      </View>
      <View style={styles.entry_buttons}>
        <Button title={"del"} onPress={() => handleDelete(item)} />
        <Button
          title={
            item.currency == BASE_CURRENCY ? FOREIGN_CURRENCY : BASE_CURRENCY
          }
          onPress={() => handleConvert(item)}
        />
        <Button title={"x" + item.split} onPress={() => handleSplit(item)} />
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Button
        onPress={() => printTransactions()}
        title="Check Transactions"
        accessibilityLabel="Print Stuff"
      />
      <FlatList
        data={allTransactions}
        renderItem={({ item }) => <TransactionEntry item={item} />}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
  },
  container: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 50,
    paddingHorizontal: 10,
  },
  transaction_entry: {
    // backgroundColor: '#f9c2ff',
    // padding: 20,
    // marginVertical: 8,
    // marginHorizontal: 16,
    borderBottomWidth: 2,
    borderBottomColor: "#a0a0a0ff",
    flex: 1,
    width: "100%",
    height: 90,
  },
  transaction_info: {
    // flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
    width: "100%",
  },
  spend: {
    fontSize: 16,
    color: "#493e3eff",
    fontWeight: "600",
  },
  reason: {
    fontSize: 16,
  },
  entry_buttons: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
});
