import React from 'react';
import { Button, View } from 'react-native';
import { StyleSheet } from 'react-native';

interface ButtonProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
}

export default function FlexibleButton(props: ButtonProps) {
  const { title, onPress, disabled } = props;
  return (
    <View style={styles.buttonWrapper}>
      <Button
        title={title}
        onPress={onPress}
        color="#390094"
        disabled={disabled}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  buttonWrapper: {
    borderStyle: 'solid',
    borderColor: '#390094',
    borderWidth: 1,
    borderRadius: 10,
    backgroundColor: '#f1e8ff',
    width: 'auto',
  },
});
