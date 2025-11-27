import React, { useContext } from 'react';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import FlexibleButton from './Button';
import { Context } from '../../App';
import { observer } from 'mobx-react-lite';

interface FormValues {
  email: string;
  password: string;
}

interface SignInFormProps {
  handleClose: () => void;
}

function SignInForm({ handleClose }: SignInFormProps) {
  const { store } = useContext(Context);

  const validationSchema = Yup.object().shape({
    email: Yup.string().email().required(),
    password: Yup.string()
      .min(8, 'Min 8 symbols')
      .max(16, 'Max 16 symbols')
      .required(),
  });

  const initialValues: FormValues = {
    email: '',
    password: '',
  };

  const handleSignIn = async (values: FormValues) => {
    console.log(values.email, values.password);
    await store.registration(values.email, values.password);
    if (store.isAuth) {
      handleClose();
    }
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={handleSignIn}
    >
      {({
        handleChange,
        handleBlur,
        handleSubmit,
        values,
        errors,
        touched,
      }) => {
        return (
          <View style={styles.formContainerWrapper}>
            <View style={styles.textInputGroup}>
              <Text style={styles.inputLabelTitle}>Email</Text>
              <TextInput
                value={values.email}
                onChangeText={handleChange('email')}
                onBlur={handleBlur('email')}
                placeholder="Enter your email"
                placeholderTextColor="#999"
                autoCapitalize="none"
                style={[
                  styles.inputField,
                  touched.email && errors.email && { borderColor: '#fc5d44' },
                ]}
              />
              {touched.email && errors.email && (
                <Text style={styles.errorText}>{errors.email}</Text>
              )}
            </View>

            <View style={styles.textInputGroup}>
              <View style={styles.inputLabel}>
                <Text style={styles.inputLabelTitle}>Password</Text>
                <Text
                  style={[
                    styles.symbolsCount,
                    touched.password && errors.password && { color: '#fc5d44' },
                  ]}
                >
                  {values.password.length}/16
                </Text>
              </View>
              <TextInput
                value={values.password}
                onChangeText={handleChange('password')}
                onBlur={handleBlur('password')}
                placeholder="Enter your password"
                placeholderTextColor="#999"
                maxLength={17}
                autoCapitalize="none"
                style={[
                  styles.inputField,
                  touched.password &&
                    errors.password && { borderColor: '#fc5d44' },
                ]}
              />
              {touched.password && errors.password && (
                <Text style={styles.errorText}>{errors.password}</Text>
              )}
            </View>

            <View style={styles.buttonWrapper}>
              <FlexibleButton title="Sign In" onPress={handleSubmit} />
            </View>

            {store.errorStatus === 400 && (
              <Text style={styles.authErrorText}>Auth error occurred</Text>
            )}
          </View>
        );
      }}
    </Formik>
  );
}

const styles = StyleSheet.create({
  formContainerWrapper: {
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
  textInputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
    marginInline: 10,
  },
  inputLabel: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  inputLabelTitle: {
    fontSize: 20,
    color: '#390094',
  },
  buttonWrapper: {
    paddingHorizontal: 10,
    marginTop: 10,
  },
  inputField: {
    backgroundColor: '#fff',
    borderRadius: 5,
    padding: 10,
    borderColor: '#d6bdff',
    borderWidth: 1,
  },
  symbolsCount: {
    fontSize: 12,
    color: '#390094',
  },
  errorText: {
    color: '#fc5d44',
  },
  authErrorText: {
    color: '#fc5d44',
    paddingHorizontal: 10,
    textAlign: 'center',
  },
});

export default observer(SignInForm);
