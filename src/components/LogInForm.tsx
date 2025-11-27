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

interface LogInFormProps {
  handleClose: () => void;
}

function LogInForm({ handleClose }: LogInFormProps) {
  const { store } = useContext(Context);

  const validationSchema = Yup.object().shape({
    email: Yup.string().email().required(),
    password: Yup.string().required(),
  });

  const initialValues: FormValues = {
    email: '',
    password: '',
  };

  const handleLogIn = async (values: FormValues) => {
    console.log(values.email, values.password);
    await store.login(values.email, values.password);
    if (store.isAuth) {
      handleClose();
    }
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={handleLogIn}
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
              <Text style={styles.inputLabelTitle}>Password</Text>
              <TextInput
                value={values.password}
                onChangeText={handleChange('password')}
                onBlur={handleBlur('password')}
                placeholder="Enter your password"
                placeholderTextColor="#999"
                maxLength={16}
                autoCapitalize="none"
                secureTextEntry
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
              <FlexibleButton title="Log In" onPress={handleSubmit} />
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
  inputLabelTitle: {
    fontSize: 20,
    color: '#390094',
  },
  textInputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
    marginInline: 10,
  },
  inputField: {
    backgroundColor: '#fff',
    borderRadius: 5,
    padding: 10,
    borderColor: '#d6bdff',
    borderWidth: 1,
  },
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
  buttonWrapper: {
    paddingHorizontal: 10,
    marginTop: 10,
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

export default observer(LogInForm);
