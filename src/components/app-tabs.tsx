import { NativeTabs } from 'expo-router/unstable-native-tabs';
import { useColorScheme } from 'react-native';

import { Colors } from '@/constants/theme';

export default function AppTabs() {
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'unspecified' ? 'light' : scheme];

  return (
    <NativeTabs
      backgroundColor={colors.background}
      indicatorColor={colors.backgroundElement}
      labelStyle={{ selected: { color: colors.text } }}>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/home.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>

      {/* <NativeTabs.Trigger name="explore">
        <NativeTabs.Trigger.Label>Explore</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/explore.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger> */}

    <NativeTabs.Trigger name = "client">
      <NativeTabs.Trigger.Label>Book</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/book.png')}
          renderingMode="template"
        />
    </NativeTabs.Trigger>
    <NativeTabs.Trigger name ="listings">
      <NativeTabs.Trigger.Label>Listings</NativeTabs.Trigger.Label>
      <NativeTabs.Trigger.Icon
      src={require('@/assets/images/tabIcons/account.png')}
        renderingMode="template">
      </NativeTabs.Trigger.Icon>
    </NativeTabs.Trigger>
    </NativeTabs>
  );
}
