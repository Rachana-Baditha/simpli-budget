import React, {useState} from 'react';
import { StyleSheet, View, TextInput, Button } from 'react-native'

export default function BudgetInput({allTransactions, setAllTransactions}){

    const [userInput, setUserInput] = useState('')
    const REGEX = /^(\d+)\s?(?:(?:for|at|on)\s*(.*))?$/g
    const INPUT_CHECK = REGEX.exec(userInput)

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
        
        return {"spend": Number(spend), "reason": reason || "", "id": Math.random(), "split": 1} 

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
        <View>
            <TextInput
                style={styles.input}
                onChangeText={setUserInput}
                value={userInput}
                placeholder="Spent for Reason"
                keyboardType="numeric"
                />
            <Button
                onPress={() => handleSubmit()}
                title="Submit"
                accessibilityLabel="Submit Value"
                disabled={INPUT_CHECK == undefined}
                blurOnSubmit={true}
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
});