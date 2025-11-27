import React from 'react';
import HomeTabIcon from '../icons/HomeTabIcon';
import ProfileTabIcon from '../icons/ProfileTabIcon';
import PomodoroTimerTab from '../icons/PomodoroTimerTab';

interface GetTabIconProps {
  route: { name: string };
  focused: boolean;
}

export default function getTabIcon({ route, focused }: GetTabIconProps) {
  let color = focused ? 'indigo' : 'grey';

  if (route.name === 'Home') {
    return <HomeTabIcon size={32} color={color} />;
  }

  if (route.name === 'Profile') {
    return <ProfileTabIcon size={32} color={color} />;
  }

  if (route.name === 'PomodoroTimer') {
    return <PomodoroTimerTab size={32} color={color} />;
  }

  return null;
}
