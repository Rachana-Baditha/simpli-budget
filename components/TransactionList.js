import React, {useState} from 'react';
import { StyleSheet, View, Text, TextInput, Button, FlatList } from 'react-native'

export default function TransactionList({allTransactions, setAllTransactions}) {

    function printTransactions(){
        console.log(allTransactions)
    }

    function handleSplit(item){
        setAllTransactions(allTransactions.map(val => val !== item ? val : {...item, "split": item.split == 1 ? 0.5 : 1}))
    }

    const TransactionEntry = ({item}) => (
        <View style={styles.transaction_entry}>
          <View style={styles.transaction_info}> 
            <Text>{item.reason}</Text>
            <Text>{item.spend}</Text>
          </View>
            <Button 
                title={"x" + item.split}
                onPress={() => handleSplit(item)}
            />
        </View>
        );

    return(
        <View style={styles.app}>
            <Button
                onPress={() => printTransactions()}
                title="Check Transactions"
                accessibilityLabel="Print Stuff"
            />
            <FlatList
                data={allTransactions}
                renderItem={({item}) => <TransactionEntry item={item}/>}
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
  transaction_entry: {
    // backgroundColor: '#f9c2ff',
    // padding: 20,
    // marginVertical: 8,
    // marginHorizontal: 16,
    borderWidth: 1,
    flex: 1,
    flexDirection: 'row',
    width: '300'
  },
  transaction_info: {
    // flex: 1,
    flexDirection: 'row',
    justifyContent: "space-between"
  },
});