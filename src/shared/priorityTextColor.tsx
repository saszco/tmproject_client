import { Priority } from '../interfaces/Priority';
import { StyleSheet } from 'react-native';

export function priorityTextColor(priorityValue: Priority | undefined) {
  switch (priorityValue) {
    case 'high':
      return priorityStyles.high;
    case 'medium':
      return priorityStyles.medium;
    case 'low':
      return priorityStyles.low;
    default:
      return priorityStyles.low;
  }
}

export function priorityContainerColor(
  priorityValue: Priority | string | undefined,
) {
  switch (priorityValue) {
    case 'high':
      return priorityStyles.highContainerColor;
    case 'medium':
      return priorityStyles.mediumContainerColor;
    case 'low':
      return priorityStyles.lowContainerColor;
    case undefined:
      return priorityStyles.lowContainerColor;
    default:
      return priorityStyles.lowContainerColor;
  }
}

const priorityStyles = StyleSheet.create({
  high: {
    color: '#ff4c30',
    fontSize: 20,
    textAlign: 'right',
  },
  medium: {
    color: '#ffba30',
    fontSize: 20,
    textAlign: 'right',
  },
  low: {
    color: '#0d8000',
    fontSize: 20,
    textAlign: 'right',
  },
  highContainerColor: {
    backgroundColor: '#ff4c30',
  },
  mediumContainerColor: {
    backgroundColor: '#ffba30',
  },
  lowContainerColor: {
    backgroundColor: '#0d8000',
  },
});
