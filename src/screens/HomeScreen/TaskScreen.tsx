import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { RouteProp, useNavigation } from '@react-navigation/native';
import CloseIcon from '../../icons/CloseIson';
import { observer } from 'mobx-react-lite';
import { useRoute } from '@react-navigation/native';
import { Task } from '../../models/response/TasksResponse';
import { priorityContainerColor } from '../../shared/priorityTextColor';
import { formatDateWithTime } from '../../shared/formatDateWithTime';
import { useTranslation } from 'react-i18next';
import Divider from '../../components/Divider';
import FlexibleButton from '../../components/Button';
import { useContext } from 'react';
import { Context } from '../../../App';

type TaskScreenRoute = RouteProp<{ Task: { task: Task } }, 'Task'>;

function TaskScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<TaskScreenRoute>();
  const { task } = route?.params;
  const { i18n } = useTranslation();
  const { store } = useContext(Context);

  const handleCompleteTask = async () => {
    const response = await store.deleteTask(task._id);
    if (response?.status === 200) {
      navigation.goBack();
    }
  };

  return (
    <SafeAreaView style={styles.wrapper}>
      <View style={styles.headerWrapper}>
        <Text style={styles.headerText}>Your task</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <CloseIcon size={32} color="#390094" />
        </TouchableOpacity>
      </View>
      <Text style={styles.title}>{task.title}</Text>
      <View style={styles.infoContainer}>
        <View style={styles.priorityContainer}>
          <Text style={styles.simpleText}>Priority: {task.priority}</Text>
          <View
            style={[priorityContainerColor(task.priority), styles.priorityLine]}
          />
        </View>
        <Text style={[styles.simpleText, { paddingHorizontal: 10 }]}>
          Due to:{'  '}
          {task.dateTime
            ? `${formatDateWithTime(task.dateTime as Date, i18n.language)}`
            : 'No deadline'}
        </Text>
        <View style={styles.dividerContainer}>
          <Divider />
        </View>
        <Text style={[styles.simpleText, { textAlign: 'center' }]}>
          Description
        </Text>
        <Text style={styles.description}>
          {task.description
            ? `${task.description}`
            : 'This task does not contain description'}
        </Text>
      </View>
      <View style={{ paddingHorizontal: 20, marginTop: 20, marginBottom: 10 }}>
        <FlexibleButton
          title="Complete task"
          onPress={() => handleCompleteTask()}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  headerWrapper: {
    width: 'auto',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
  },
  headerText: { fontSize: 20, fontWeight: '500', color: '#390094' },
  infoContainer: {
    marginInline: 20,
    paddingInline: 10,
    paddingTop: 20,
    flex: 1,
    borderColor: '#390094',
    borderWidth: 1,
    borderRadius: 30,
    backgroundColor: '#ede3fc',
    display: 'flex',
    flexDirection: 'column',
    gap: 15,
  },
  title: {
    fontSize: 18,
    fontWeight: '400',
    color: '#390094',
    marginHorizontal: 20,
    marginBottom: 20,
  },
  priorityContainer: {
    display: 'flex',
    flexDirection: 'row',
    marginBottom: 7,
    width: 'auto',
    justifyContent: 'space-between',
    margin: 10,
  },
  priorityLine: { width: '30%', borderRadius: 20 },
  simpleText: {
    fontSize: 18,
    fontWeight: '400',
    color: '#390094',
  },
  dividerContainer: {
    marginHorizontal: 15,
    marginVertical: 15,
  },
  description: {
    fontSize: 14,
    fontWeight: '300',
    color: '#757575',
    paddingHorizontal: 10,
  },
});

export default observer(TaskScreen);
