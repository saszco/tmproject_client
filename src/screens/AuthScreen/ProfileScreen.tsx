import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import FlexibleButton from '../../components/Button';
import { useNavigation } from '@react-navigation/native';
import { useEffect, useContext } from 'react';
import { Context } from '../../../App';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { observer } from 'mobx-react-lite';
import UserCircle from '../../icons/UserCircle';

function ProfileScreen() {
  const { t } = useTranslation();
  const navigation = useNavigation<any>();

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

  if (store.isAuth) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.infoContainer}>
          <View>
            <UserCircle size={150} color="#8151cf" />
          </View>
          <Text style={styles.text}>Hello again!</Text>
          <View style={styles.tipContainer}>
            <Text style={styles.tipText}>
              The best way to start doing is to stop talking and start doing.
            </Text>
          </View>
        </View>
        <View>
          <Text style={styles.text}>Want to leave app?</Text>
          <FlexibleButton title="Log out" onPress={() => store.logout()} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.mainContainer}>
      <Text style={styles.mainTitle}>My Profile 👋🏻</Text>
      <View style={styles.contentContainer}>
        <View style={styles.iconContainer}>
          <UserCircle size={140} color="#ebdeff" />
          <Text style={styles.smallText}>Welcome!</Text>
        </View>
        <View style={styles.buttonContainer}>
          <FlexibleButton
            title="Log in"
            onPress={() => navigation.navigate('LogIn')}
          />
          <FlexibleButton
            title="Create account"
            onPress={() => navigation.navigate('SignIn')}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: '#ebdeff',
    flex: 1,
    width: 'auto',
  },
  contentContainer: {
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginBottom: -10,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#827694',
    justifyContent: 'center',
    alignContent: 'center',
  },
  mainTitle: {
    marginHorizontal: 30,
    fontSize: 30,
    marginTop: 10,
    marginBottom: 10,
    color: '#390094',
  },
  buttonContainer: {
    width: '100%',
    gap: 16,
    paddingInline: 40,
    marginTop: 20,
    paddingBottom: 40,
  },
  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  smallText: {
    fontSize: 24,
    color: '#390094',
  },
  container: {
    flex: 1,
    width: 'auto',
    backgroundColor: '#fff',
    alignItems: 'center',
    display: 'flex',
    justifyContent: 'space-between',
  },
  infoContainer: {
    alignItems: 'center',
    marginTop: 50,
    paddingInline: 20,
  },
  tipContainer: {
    borderWidth: 1,
    paddingInline: 18,
    paddingVertical: 12,
    borderRadius: 10,
    borderColor: '#390094',
    backgroundColor: '#f1e8ff',
  },
  tipText: {
    color: '#390094',
    fontSize: 18,
  },
  text: {
    color: '#390094',
    fontSize: 24,
    marginBottom: 15,
  },
});

export default observer(ProfileScreen);
