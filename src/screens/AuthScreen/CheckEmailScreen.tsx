import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';

export default function CheckEmailScreen() {
  const { t } = useTranslation();
  return (
    <SafeAreaView>
      <View>
        <Text>{t('profileScreen.title')}</Text>
      </View>
    </SafeAreaView>
  );
}
