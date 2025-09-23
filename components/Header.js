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

export default function Header({
  defaultCurrency,
  setDefaultCurrency,
  BASE_CURRENCY,
  FOREIGN_CURRENCY,
}) {
  function toggleCurrency() {
    setDefaultCurrency(
      defaultCurrency == BASE_CURRENCY ? FOREIGN_CURRENCY : BASE_CURRENCY
    );
  }
  return (
    <View>
      <Text>Amsterdam Trip</Text>
      <Button
        onPress={() => toggleCurrency()}
        title={defaultCurrency}
        // style={styles.button}
      />
    </View>
  );
}
