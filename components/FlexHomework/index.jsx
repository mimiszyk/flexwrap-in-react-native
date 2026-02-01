import { View, Text, StyleSheet, useWindowDimensions } from 'react-native';

export default function App() {
  const { width } = useWindowDimensions();
  const items = Array.from({ length: 10 });

  return (
    <View style={styles.screen}>
      <View style={[styles.container, { width }]}>
        {items.map((_, index) => (
          <View key={index} style={styles.box}>
            <Text style={styles.text}>#{index + 1}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
    screen: {
      flex: 1,
    },
    container: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      padding: 10,
    },
    box: {
      width: 80,
      height: 80,
      backgroundColor: 'pink',
      margin: 10,
      justifyContent: 'center',
      alignItems: 'center',
    },
    text: {
      fontSize: 18,
      fontWeight: 'bold',
    },
  });
  