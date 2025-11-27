import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import FlexibleButton from '../../components/Button';
import { useNavigation } from '@react-navigation/native';
import { useContext, useEffect } from 'react';
import { Context } from '../../../App';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { observer } from 'mobx-react-lite';
import AddUserIcon from '../../icons/AddUserIcon';
import PlusIcon from '../../icons/PlusIcon';
import { priorityContainerColor } from '../../shared/priorityTextColor';
import Divider from '../../components/Divider';
import { formatReadableDate } from '../../shared/formatReadableDate';

function Main() {
  const { i18n } = useTranslation();
  const { store } = useContext(Context);
  useEffect(() => {
    const checkToken = async () => {
      const token = await AsyncStorage.getItem('token');
      if (token) {
        store.checkAuth();
      }
    };
    checkToken();
  }, [store]);

  useEffect(() => {
    if (store.isAuth) {
      store.fetchTasks();
    }
  }, [store.isAuth, store]);

  // const { t } = useTranslation();
  const navigation = useNavigation<any>();

  if (!store.isAuth || !store.user.isActivated) {
    return (
      <SafeAreaView style={styles.mainUnauthContainer}>
        <View style={styles.welcomeContainer}>
          <AddUserIcon size={140} color="#390094" />
          <Text style={styles.welcomeMessage}>Welcome to task manager!</Text>
          <Text style={styles.text}>
            Authorize to add and manage your tasks!
          </Text>
          <FlexibleButton
            title="Go to profile"
            onPress={() => navigation.navigate('Profile')}
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.mainContainer}>
      <View style={styles.headerContainer}>
        <Text style={styles.mainTitle}>Your tasks</Text>
        <TouchableOpacity onPress={() => navigation.navigate('CreateTask')}>
          <PlusIcon size={32} color="#390094" />
        </TouchableOpacity>
      </View>
      <View style={styles.contentContainer}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={styles.scrollContainer}
        >
          {store.tasks.withoutDate && (
            <View style={styles.tasksContainer}>
              <Text style={styles.tasksHeader}>General</Text>
              <FlatList
                data={store.tasks.withoutDate}
                keyExtractor={item => item._id}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    onPress={() => navigation.navigate('Task', { task: item })}
                  >
                    <View style={styles.itemContainer}>
                      <View style={styles.mainItemInfo}>
                        <Text style={styles.itemTitle} numberOfLines={1}>
                          {item.title}
                        </Text>
                        <Text style={styles.itemDescription} numberOfLines={1}>
                          {item.description
                            ? item.description
                            : 'No description'}
                        </Text>
                      </View>
                      <View
                        style={[
                          priorityContainerColor(item?.priority),
                          styles.priorityContainer,
                        ]}
                      />
                    </View>
                  </TouchableOpacity>
                )}
              />
              <View style={styles.dividerContainer}>
                <Divider />
              </View>
            </View>
          )}

          {store.tasks.withDate && (
            <View>
              <FlatList
                data={store.tasks.withDate}
                keyExtractor={item => item.date}
                renderItem={({ item }) => (
                  <View style={styles.tasksContainer}>
                    <Text style={styles.tasksHeader}>
                      🗓️ {formatReadableDate(item.date, i18n.language)}
                    </Text>
                    <FlatList
                      data={item.tasks}
                      keyExtractor={task => task._id}
                      renderItem={({ item }) => (
                        <TouchableOpacity
                          onPress={() =>
                            navigation.navigate('Task', { task: item })
                          }
                        >
                          <View style={styles.itemContainer}>
                            <View style={styles.mainItemInfo}>
                              <Text style={styles.itemTitle} numberOfLines={1}>
                                {item.title}
                              </Text>
                              <Text
                                style={styles.itemDescription}
                                numberOfLines={1}
                              >
                                {item.description
                                  ? item.description
                                  : 'No description'}
                              </Text>
                            </View>
                            <View
                              style={[
                                priorityContainerColor(item?.priority),
                                styles.priorityContainer,
                              ]}
                            />
                          </View>
                        </TouchableOpacity>
                      )}
                    />
                    <View style={styles.dividerContainer}>
                      <Divider />
                    </View>
                  </View>
                )}
              />
            </View>
          )}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  mainUnauthContainer: {
    backgroundColor: '#ebdeff',
    flex: 1,
    paddingHorizontal: 40,
    justifyContent: 'center',
    marginHorizontal: 20,
    marginBottom: 25,
    marginTop: 80,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#8151cf',
  },
  welcomeContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  welcomeMessage: {
    fontSize: 28,
    color: '#390094',
    textAlign: 'center',
    marginBottom: 5,
  },
  text: {
    fontSize: 18,
    color: '#9d81c9',
    textAlign: 'center',
    marginBottom: 10,
  },
  mainContainer: {
    backgroundColor: '#fff',
    flex: 1,
    width: 'auto',
  },
  mainTitle: {
    fontSize: 30,
    color: '#390094',
  },
  headerContainer: {
    marginHorizontal: 30,
    marginTop: 10,
    marginBottom: 10,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  contentContainer: {
    flex: 1,
    backgroundColor: '#f4edff',
    marginHorizontal: 20,
    marginBottom: -10,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#390094',
    padding: 20,
  },
  scrollContainer: {
    flex: 1,
  },
  tasksContainer: {
    display: 'flex',
    flex: 1,
  },
  tasksHeader: {
    fontSize: 22,
    color: '#390094',
    marginBottom: 10,
    paddingLeft: 10,
    textShadowColor: 'rgba(0, 0, 0, 0.25)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  itemContainer: {
    display: 'flex',
    flex: 1,
    flexDirection: 'row',
    marginBottom: 7,
    justifyContent: 'space-between',
  },
  mainItemInfo: {
    display: 'flex',
    gap: 1,
    width: '85%',
  },
  itemTitle: {
    fontSize: 18,
    color: '#390094',
    fontWeight: 500,
  },
  itemDescription: {
    color: '#7a7a7a',
  },
  priorityContainer: {
    width: '5%',
    borderRadius: 20,
  },
  dividerContainer: {
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default observer(Main);
