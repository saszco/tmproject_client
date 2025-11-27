/* eslint-disable react-native/no-inline-styles */
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import CloseIcon from '../../icons/CloseIson';
import { useNavigation } from '@react-navigation/native';
import CreateTaskForm from '../../components/CreateTaskForm';
import { observer } from 'mobx-react-lite';

function CreateTask() {
  const { t } = useTranslation();
  const navigation = useNavigation<any>();

  return (
    <SafeAreaView style={styles.wrapper}>
      <View style={styles.headerWrapper}>
        <Text style={styles.headerText}>
          {t('homeScreen.createTask.title')}
        </Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <CloseIcon size={32} color="#390094" />
        </TouchableOpacity>
      </View>
      <View style={styles.wrapper}>
        <CreateTaskForm />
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
  headerText: {
    fontSize: 20,
    fontWeight: '500',
    color: '#390094',
  },
});

export default observer(CreateTask);
