import React, {useState} from 'react';
import { StyleSheet, View, TextInput, Button } from 'react-native'

export default function BudgetInput({allTransactions, setAllTransactions}){

    const [userInput, setUserInput] = useState('')
    const REGEX = /^(\d+)\s?(?:(?:for|at|on)\s*(.*))?$/g
    const INPUT_CHECK = REGEX.exec(userInput)

    function capitalizePhrase(phrase){

        return phrase.split(" ").map( word => word[0].toUpperCase() + word.slice(1,word.length)).join(" ")

    }

    function splitInput(){

        let spend = 0
        let reason = ""
        let input_regex = INPUT_CHECK

        if(input_regex){
            [spend,reason] = input_regex.slice(1,3)
        }
        else{
            console.log("Regex Failed")
        }
        
        return {"spend": Number(spend), "reason": reason ? capitalizePhrase(reason) : "", "id": Math.random(), "split": 1} 

    }

    function handleSubmit(){
        let new_transaction = splitInput(userInput)

        if( new_transaction["spend"] > 0){
            setAllTransactions(current => [...current, new_transaction])
            console.log("New Transaction Added")
            setUserInput('')
        }
        else{
            console.log("Failed to Add New Transaction")
        }
    }

    return(
        <View style={styles.budget_container}>
            <TextInput
                style={styles.input}
                onChangeText={setUserInput}
                value={userInput}
                placeholder="Spent for Reason"
                onSubmitEditing={() => handleSubmit()}
                />
            <View style={{...styles.button, backgroundColor: INPUT_CHECK == undefined ? '#a3a3a3ff' : '#9f5b5bff'}}>
            <Button
                onPress={() => handleSubmit()}
                title=">"
                accessibilityLabel="Submit Value"
                disabled={INPUT_CHECK == undefined}
                blurOnSubmit={true}
                color="#fff"
                style={styles.button}
                />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
  input: {
    width: 120,
    margin: 12,
    color: '#433838ff'
    // padding: 10,
  },
  budget_container: {
    borderWidth: 2,
    flexDirection: 'row',
    // height: 40
    padding: 5,
    paddingHorizontal: 7,
    alignItems:"center",
    borderRadius: 30,
    borderColor: '#cfcfcfff'

  },
  button: {
    width: 40,
    height: 40,
    borderRadius: 20,
    fontSize: 22,
  }
});