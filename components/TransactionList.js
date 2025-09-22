import React, {useState} from 'react';
import { StyleSheet, View, Text, TextInput, Button, FlatList } from 'react-native'

export default function TransactionList({allTransactions, setAllTransactions}) {

    function printTransactions(){
        console.log(allTransactions)
    }

    function handleSplit(item){
        setAllTransactions(allTransactions.map(val => val !== item ? val : {...item, "split": item.split == 1 ? 0.5 : 1}))
    }

    const Item = ({item}) => (
        <View style={styles.item}>
            <Text>{item.spend + " " + item.reason}</Text>
            <Button 
                title={"x" + item.split}
                onPress={() => handleSplit(item)}
            />
        </View>
        );

    return(
        <View style={styles.app}>
            <Text></Text>
            <Button
                onPress={() => printTransactions()}
                title="Check Transactions"
                accessibilityLabel="Print Stuff"
            />
            <FlatList
                data={allTransactions}
                renderItem={({item}) => <Item item={item}/>}
                keyExtractor={item => item.id}
            />
        </View>
    )
}

const styles = StyleSheet.create({
  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
  },
  app: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  item: {
    backgroundColor: '#f9c2ff',
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
  },
  title: {
    fontSize: 32,
  },
});