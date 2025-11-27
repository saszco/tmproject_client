import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import LogInForm from '../../components/LogInForm';
import { useNavigation } from '@react-navigation/native';
import CloseIcon from '../../icons/CloseIson';
import { observer } from 'mobx-react-lite';
import { useContext } from 'react';
import { Context } from '../../../App';

function LogInScreen() {
  const { store } = useContext(Context);
  const { t } = useTranslation();
  const navigation = useNavigation<any>();

  const handleCloseScreen = () => {
    navigation.goBack();
    store.setErrorStatus(undefined);
  };

  return (
    <SafeAreaView style={styles.wrapper}>
      <View style={styles.headerWrapper}>
        <Text style={styles.headerText}>Log in into your account</Text>
        <TouchableOpacity onPress={handleCloseScreen}>
          <CloseIcon size={32} color="#390094" />
        </TouchableOpacity>
      </View>
      <View style={styles.wrapper}>
        <LogInForm handleClose={handleCloseScreen} />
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

export default observer(LogInScreen);
