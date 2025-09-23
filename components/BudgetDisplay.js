import React, { useState, useEffect } from "react";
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

export default function BudgetDisplay({ spenditure, totalBudget }) {
  return (
    <View style={styles.display}>
      <Text style={styles.spenditure}>{"$" + spenditure}</Text>
      <Text> / {totalBudget}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  display: {
    flexDirection: "row",
    padding: 48,
  },
  spenditure: {
    fontSize: 60,
  },
  //   total: {
  //     alignItems: 'center'
  //   }
});
