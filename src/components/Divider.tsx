import { View, StyleSheet } from 'react-native';

export default function Divider() {
  return <View style={styles.divider} />;
}

const styles = StyleSheet.create({
  divider: {
    height: 1.5,
    backgroundColor: '#6700b0',
    width: '100%',
    opacity: 0.4,
  },
});
