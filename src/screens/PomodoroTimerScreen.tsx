import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import PlayButton from '../icons/PlayButton';
import ResetButton from '../icons/ResetButton';

const DURATIONS = [10, 15, 20, 25, 30];

export default function PomodoroTimerScreen() {
  const { t } = useTranslation();

  const [selectedMinutes, setSelectedMinutes] = useState<number | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<number | null>(null);

  const startTimer = () => {
    if (!selectedMinutes) return;
    setSecondsLeft(selectedMinutes * 60);
    setIsRunning(true);
  };

  useEffect(() => {
    if (isRunning && secondsLeft > 0) {
      intervalRef.current = setInterval(() => {
        setSecondsLeft(prev => prev - 1);
      }, 1000);
    } else if (secondsLeft === 0 && isRunning) {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
      }
      setIsRunning(false);
    }

    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, secondsLeft]);

  const formatTime = (totalSeconds: any) => {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds
      .toString()
      .padStart(2, '0')}`;
  };

  const resetTimer = () => {
    setIsRunning(false);
    setSecondsLeft(0);
    setSelectedMinutes(null);
  };

  return (
    <SafeAreaView style={styles.mainContainer}>
      <Text style={styles.mainTitle}>{`${t(
        'pomodoroTimerScreen.title',
      )} 🍅`}</Text>
      <View style={styles.contentContainer}>
        <View style={styles.timerContainer}>
          <TouchableOpacity onPress={resetTimer}>
            <ResetButton size={35} color={isRunning ? '#de6949' : '#a878f5'} />
          </TouchableOpacity>
          <Text style={styles.timerCounter}>{formatTime(secondsLeft)}</Text>
          <TouchableOpacity onPress={startTimer} disabled={isRunning}>
            <PlayButton size={35} color={isRunning ? '#71963f' : '#a878f5'} />
          </TouchableOpacity>
        </View>

        <View style={styles.selectMinutesContainer}>
          {DURATIONS.map(minutes => (
            <TouchableOpacity
              key={minutes}
              onPress={() => setSelectedMinutes(minutes)}
              style={[
                styles.selectMinuteButton,
                selectedMinutes === minutes && styles.selectedButton,
                isRunning &&
                  selectedMinutes !== minutes &&
                  styles.disabledTimeButton,
              ]}
              disabled={isRunning}
            >
              <Text
                style={[
                  styles.minutesText,
                  isRunning &&
                    selectedMinutes !== minutes &&
                    styles.disabledMinutesText,
                ]}
              >
                {minutes}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.descriptionContainer}>
          <Text style={styles.descriptionTitle}>
            {t('pomodoroTimerScreen.descriptionTitle')}
          </Text>
          <View style={styles.pointsContainer}>
            <Text style={styles.descriptionPoint}>
              1️⃣ {t('pomodoroTimerScreen.point1')}
            </Text>
            <Text style={styles.descriptionPoint}>
              2️⃣ {t('pomodoroTimerScreen.point2')}
            </Text>
            <Text style={styles.descriptionPoint}>
              3️⃣ {t('pomodoroTimerScreen.point3')}
            </Text>
            <Text style={styles.descriptionPoint}>
              4️⃣ {t('pomodoroTimerScreen.point4')}
            </Text>
            <Text style={styles.descriptionPoint}>
              5️⃣ {t('pomodoroTimerScreen.point5')}
            </Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: '#d6bdff',
    flex: 1,
    width: 'auto',
  },
  contentContainer: {
    flex: 1,
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginBottom: -10,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#827694',
  },
  mainTitle: {
    marginHorizontal: 30,
    fontSize: 30,
    marginTop: 10,
    marginBottom: 10,
    color: '#390094',
  },
  selectMinutesContainer: {
    display: 'flex',
    flexDirection: 'row',
    width: 'auto',
    justifyContent: 'space-around',
    padding: 20,
  },
  selectMinuteButton: {
    width: 'auto',
    borderWidth: 1,
    paddingInline: 15,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: '#ebdeff',
    borderColor: '#390094',
  },
  selectedButton: {
    borderColor: '#71963f',
    backgroundColor: '#e7ffc7',
  },
  minutesText: {
    color: '#390094',
    fontSize: 20,
  },
  timerContainer: {
    display: 'flex',
    flexDirection: 'row',
    gap: 15,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 15,
  },
  timerCounter: {
    width: 200,
    textAlign: 'center',
    fontSize: 70,
    color: '#6534b3',
    fontWeight: '300',
  },
  disabledTimeButton: {
    backgroundColor: '#f8f5fc',
    borderColor: '#ccb7ed',
  },
  disabledMinutesText: {
    color: '#b997f0',
  },
  descriptionContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: 15,
    paddingInline: 20,
    paddingTop: 5,
  },
  descriptionTitle: {
    fontSize: 24,
    color: '#390094',
    fontWeight: 500,
  },
  descriptionPoint: {
    fontSize: 18,
    fontWeight: 400,
    color: '#6d24e0',
  },
  pointsContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: 15,
  },
});
