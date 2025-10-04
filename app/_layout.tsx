import {useState} from "react";
import { View,Text,StyleSheet,Button} from "react-native";


export default function Layout() {
  const [count, setCount] = useState(0);
  return (
    <>
    <View style={{flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', marginTop: 150,marginBottom: 150}}>
        <View style={{flexDirection: 'column', justifyContent: 'center', alignItems: 'center', marginBottom: 20,borderColor:'black',borderWidth:3,padding:10,height:250,width:120,borderRadius:20}}>
            <View style={count === 0 || count === 1 ? styles.circle00 : styles.circle11}>
            </View>
            <View style={count === 1 || count === 2 ? styles.circle00 : styles.circle21}>
            </View>
            <View style={count === 2 || count === 0 ? styles.circle00 : styles.circle31}>
            </View>
        </View>
    </View>
    <View style={{height: 35, width: 100, alignSelf: 'center', alignItems: 'center',borderRadius: 10, backgroundColor: 'blue'}}>
        <Button title="Click me" onPress={() => {
          if(count < 2) {setCount(count + 1)}
          else {setCount(0)}
        }} />
    </View>
    <Text>Count: {count}</Text>

    </>

  );
}


const styles = StyleSheet.create({
  circle11: {
    backgroundColor: 'red',
    padding: 10,
    alignItems: 'center',
    height: 60,
    width: 60,
    borderRadius: 30,
    justifyContent: 'center',
    marginBottom: 10,
    borderWidth:3,
    borderColor:'black'
  },
  circle21: {
    backgroundColor: 'yellow',
    padding: 10,
    alignItems: 'center',
    height: 60,
    width: 60,
    borderRadius: 30,
    justifyContent: 'center',
    marginBottom: 10,
    borderWidth:3,
    borderColor:'black'
  },
  circle31: {
    backgroundColor: 'green',
    padding: 10,
    alignItems: 'center',
    height: 60,
    width: 60,
    borderRadius: 30,
    justifyContent: 'center',
    marginBottom: 10,
    borderWidth:3,
    borderColor:'black'
  },
  circle00: {
    backgroundColor: 'gray',
    padding: 10,
    alignItems: 'center',
    height: 60,
    width: 60,
    borderRadius: 30,
    justifyContent: 'center',
    marginBottom: 10,
    borderWidth:3,
    borderColor:'black'
  }
});
