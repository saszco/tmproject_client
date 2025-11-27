import React, { useContext, useState } from 'react';
import { Formik } from 'formik';
import * as Yup from 'yup';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/native';
import { FormValues } from '../interfaces/CreateTaskFormValues';
import {
  View,
  TextInput,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
} from 'react-native';
import FlexibleButton from './Button';
import CloseIcon from '../icons/CloseIson';
import Divider from './Divider';
import { priorityTextColor } from '../shared/priorityTextColor';
import { observer } from 'mobx-react-lite';
import { Context } from '../../App';

function CreateTaskForm() {
  const { t } = useTranslation();
  const navigation = useNavigation<any>();
  const [showPicker, setShowPicker] = useState(false);
  const [pickerMode, setPickerMode] = useState<'date' | 'time'>('date');
  const [tempDate, setTempDate] = useState<Date>(new Date());
  const [priorityMenuOpen, setPriorityMenuOpen] = useState(false);
  const { store } = useContext(Context);

  const validationSchema = Yup.object().shape({
    title: Yup.string()
      .required(t('homeScreen.createTask.errors.titleRequired'))
      .max(100, t('homeScreen.createTask.errors.titleMaxLength')),
    description: Yup.string().max(
      500,
      t('homeScreen.createTask.errors.descriptionMaxLength'),
    ),
    dateTime: Yup.date().nullable(),
    priority: Yup.mixed<'low' | 'middle' | 'high'>()
      .oneOf(['low', 'middle', 'high'])
      .nullable(),
  });

  const initialValues: FormValues = {
    title: '',
    description: '',
    dateTime: undefined,
    priority: undefined,
  };

  const handleCreateTask = async (values: FormValues) => {
    console.log('Form submitted');
    const response = await store.addTask({ userId: store.user.id, ...values });
    if (response?.status === 200) {
      await store.fetchTasks();
      navigation.goBack();
    }
  };

  const formatDate = (date: Date | string | null) => {
    if (!date) return '';
    const dateObj = date instanceof Date ? date : new Date(date);
    if (isNaN(dateObj.getTime())) return '';
    // Display UTC date
    const year = dateObj.getUTCFullYear();
    const month = String(dateObj.getUTCMonth() + 1).padStart(2, '0');
    const day = String(dateObj.getUTCDate()).padStart(2, '0');
    return `${day}.${month}.${year}`;
  };

  const formatTime = (date: Date | string | null) => {
    if (!date) return '';
    const dateObj = date instanceof Date ? date : new Date(date);
    if (isNaN(dateObj.getTime())) return '';
    // Use LOCAL time, not UTC
    const hours = String(dateObj.getHours()).padStart(2, '0');
    const minutes = String(dateObj.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
  };

  const openPicker = (
    mode: 'date' | 'time',
    currentValue?: Date | string | null,
  ) => {
    setPickerMode(mode);
    if (currentValue) {
      const dateObj =
        currentValue instanceof Date ? currentValue : new Date(currentValue);
      setTempDate(isNaN(dateObj.getTime()) ? new Date() : dateObj);
    } else {
      setTempDate(new Date());
    }
    setShowPicker(true);
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={handleCreateTask}
    >
      {({
        handleChange,
        handleBlur,
        handleSubmit,
        setFieldValue,
        values,
        errors,
        touched,
      }) => {
        const handlePickerChange = (event: any, selected?: Date) => {
          if (selected) {
            setTempDate(selected);
          }
          if (event?.type === 'dismissed') {
            setShowPicker(false);
          }
        };

        console.log(values);

        return (
          <>
            <View style={styles.formContainerWrapper}>
              <View style={styles.textInputGroup}>
                <View style={styles.inputLabel}>
                  <Text style={styles.inputLabelTitle}>
                    {t('homeScreen.createTask.titleInput')}
                  </Text>
                  <Text
                    style={[
                      styles.symbolsCount,
                      touched.title && errors.title && { color: '#fc5d44' },
                    ]}
                  >
                    {values.title.length}/100
                  </Text>
                </View>
                <TextInput
                  value={values.title}
                  onChangeText={handleChange('title')}
                  onBlur={handleBlur('title')}
                  style={[
                    styles.inputField,
                    touched.title && errors.title && { borderColor: '#fc5d44' },
                  ]}
                  placeholder={t('homeScreen.createTask.titleInputPlaceholder')}
                  placeholderTextColor="#999"
                  maxLength={101}
                />
                {touched.title && errors.title && (
                  <Text style={styles.errorText}>{errors.title}</Text>
                )}
              </View>

              <View style={styles.textInputGroup}>
                <View style={styles.inputLabel}>
                  <Text style={styles.inputLabelTitle}>
                    {t('homeScreen.createTask.description')}
                  </Text>
                  <Text
                    style={[
                      styles.symbolsCount,
                      touched.description &&
                        errors.description && { color: '#fc5d44' },
                    ]}
                  >
                    {values.description.length}/500
                  </Text>
                </View>
                <TextInput
                  value={values.description}
                  onChangeText={handleChange('description')}
                  onBlur={handleBlur('description')}
                  multiline
                  numberOfLines={6}
                  textAlignVertical="top"
                  style={[
                    styles.inputField,
                    touched.description &&
                      errors.description && { borderColor: '#fc5d44' },
                  ]}
                  placeholder={t(
                    'homeScreen.createTask.descriptionInputPlaceholder',
                  )}
                  placeholderTextColor="#999"
                  maxLength={501}
                />
                {touched.description && errors.description && (
                  <Text style={styles.errorText}>{errors.description}</Text>
                )}
              </View>

              <View style={styles.datePickButtonsWrapper}>
                <FlexibleButton
                  title={
                    values.dateTime
                      ? formatDate(values.dateTime)
                      : t('homeScreen.createTask.selectDate')
                  }
                  onPress={() => openPicker('date', values.dateTime)}
                />
                <FlexibleButton
                  title={
                    values.dateTime
                      ? formatTime(values.dateTime)
                      : t('homeScreen.createTask.selectTime')
                  }
                  onPress={() => openPicker('time', values.dateTime)}
                />
              </View>

              {showPicker && (
                <Modal
                  transparent
                  animationType="slide"
                  onRequestClose={() => setShowPicker(false)}
                >
                  <View style={styles.modalOverlay}>
                    <View style={styles.modalContainer}>
                      <View style={styles.modalCloseButton}>
                        <TouchableOpacity onPress={() => setShowPicker(false)}>
                          <CloseIcon size={36} color="#fff" />
                        </TouchableOpacity>
                      </View>
                      <DateTimePicker
                        value={tempDate}
                        mode={pickerMode}
                        display="spinner"
                        onChange={handlePickerChange}
                        minimumDate={new Date()}
                      />
                      <View style={styles.submitModalButtonWrapper}>
                        <FlexibleButton
                          title="Select"
                          onPress={() => {
                            let finalDate: Date;

                            if (pickerMode === 'date') {
                              // Date mode: use selected date, preserve existing LOCAL time or use current LOCAL time
                              finalDate = new Date(tempDate);

                              if (values.dateTime) {
                                const existing = new Date(values.dateTime);
                                // Preserve LOCAL time
                                finalDate.setHours(
                                  existing.getHours(),
                                  existing.getMinutes(),
                                  existing.getSeconds(),
                                  0,
                                );
                              } else {
                                const now = new Date();
                                finalDate.setHours(
                                  now.getHours(),
                                  now.getMinutes(),
                                  now.getSeconds(),
                                  0,
                                );
                                if (finalDate <= now) {
                                  finalDate.setTime(now.getTime() + 60000);
                                }
                              }
                            } else {
                              // Time mode: take selected time and store it as LOCAL time
                              const selectedHours = tempDate.getHours();
                              const selectedMinutes = tempDate.getMinutes();
                              const selectedSeconds = tempDate.getSeconds();

                              if (values.dateTime) {
                                const existing = new Date(values.dateTime);
                                finalDate = new Date(existing);
                                // Preserve LOCAL date
                                finalDate.setFullYear(
                                  existing.getFullYear(),
                                  existing.getMonth(),
                                  existing.getDate(),
                                );
                              } else {
                                const now = new Date();
                                finalDate = new Date(now);
                                finalDate.setFullYear(
                                  now.getFullYear(),
                                  now.getMonth(),
                                  now.getDate(),
                                );
                              }

                              // Set LOCAL time
                              finalDate.setHours(
                                selectedHours,
                                selectedMinutes,
                                selectedSeconds,
                                0,
                              );

                              const now = new Date();
                              if (finalDate <= now) {
                                finalDate.setTime(now.getTime() + 60000);
                              }
                            }

                            setFieldValue('dateTime', finalDate.toISOString());
                            setShowPicker(false);
                          }}
                        />
                      </View>
                    </View>
                  </View>
                </Modal>
              )}
              <View style={styles.dividerWrapper}>
                <Divider />
              </View>
              <View style={styles.priorityContainer}>
                <FlexibleButton
                  title={t('homeScreen.createTask.priority.title')}
                  onPress={() => setPriorityMenuOpen(prev => !prev)}
                />
                <View style={styles.priorityRightArea}>
                  <Text style={priorityTextColor(values.priority)}>
                    {values.priority
                      ? t(`homeScreen.createTask.priority.${values.priority}`)
                      : ''}
                  </Text>
                  {values.priority && (
                    <TouchableOpacity
                      onPress={() => setFieldValue('priority', null)}
                    >
                      <CloseIcon size={28} color="#390094" />
                    </TouchableOpacity>
                  )}
                </View>
              </View>
              {priorityMenuOpen && (
                <View style={styles.dropdownList}>
                  {(['high', 'medium', 'low'] as const).map(p => (
                    <TouchableOpacity
                      key={p}
                      onPress={() => {
                        setFieldValue('priority', p);
                        setPriorityMenuOpen(false);
                      }}
                    >
                      <Text style={styles.dropdownItem}>
                        {t(`homeScreen.createTask.priority.${p}`)}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>
            <View style={styles.submitButtonWrapper}>
              <FlexibleButton title="Submit" onPress={handleSubmit} />
            </View>
          </>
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
    gap: 10,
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
    paddingInline: 5,
  },
  inputLabelTitle: {
    fontSize: 20,
    color: '#390094',
  },
  submitButtonWrapper: {
    margin: 20,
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
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalContainer: {
    padding: 20,
    backgroundColor: '#390094',
    borderRadius: 30,
    alignItems: 'center',
  },
  datePickButtonsWrapper: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10,
  },
  modalCloseButton: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignSelf: 'stretch',
  },
  submitModalButtonWrapper: {
    marginBottom: 20,
    alignSelf: 'stretch',
    paddingInline: 40,
    marginTop: 10,
  },
  dividerWrapper: {
    paddingInline: 10,
    marginTop: 5,
    marginBottom: 10,
  },
  priorityContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  priorityRightArea: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  dropdownList: {
    marginLeft: 10,
    marginTop: -5,
    width: 160,
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    backgroundColor: '#fff',
    borderColor: '#d6bdff',
    display: 'flex',
    gap: 8,
  },
  dropdownItem: {
    fontSize: 16,
    color: '#390094',
  },
});

export default observer(CreateTaskForm);
