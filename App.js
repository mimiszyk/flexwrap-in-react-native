import {Text, View} from "react-native";
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';
import FlexHomework from "./components/FlexHomework";


import styles from "./App.styles";

export default function App() {
    return (
        <SafeAreaProvider>
	  <SafeAreaView style={styles.mainContainer}>
          
            <FlexHomework/>
  
        </SafeAreaView>
      </SafeAreaProvider>
    );
}