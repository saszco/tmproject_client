import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import SignInForm from '../../components/SignInForm';
import CloseIcon from '../../icons/CloseIson';
import { useContext } from 'react';
import { Context } from '../../../App';
import { useNavigation } from '@react-navigation/native';
import { observer } from 'mobx-react-lite';

function SignInScreen() {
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
        <Text style={styles.headerText}>Sign up</Text>
        <TouchableOpacity onPress={handleCloseScreen}>
          <CloseIcon size={32} color="#390094" />
        </TouchableOpacity>
      </View>
      <View style={styles.wrapper}>
        <SignInForm handleClose={handleCloseScreen} />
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

export default observer(SignInScreen);
