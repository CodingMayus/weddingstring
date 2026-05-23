import { Platform, StyleSheet, SafeAreaView, View, Pressable, Image, Text } from 'react-native';
import React from 'react';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={[styles.heroCard, Platform.OS === 'web' && styles.heroCardWeb]}>
          <Image source={require('@/assets/images/wedding-string-logo.webp')} style={styles.logoImage} accessibilityLabel="Weddingstring logo" />
          <View style={styles.heroSection}>
            <ThemedText type="title" style={styles.logoText}>
              weddingstring
            </ThemedText>
            <ThemedText type="title" style={styles.title}>
             Book The Best Classical Musicians in Toronto Today!
            </ThemedText>
  
            <View style={styles.buttonRow}>
            
            </View>
          </View>
        </View>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  safeArea: {
    flex: 1,
    width: '100%',
    maxWidth: MaxContentWidth,
    paddingHorizontal: Platform.OS === 'web' ? Spacing.four : Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroCard: {
    width: '100%',
    backgroundColor: '#ffffff',
    borderColor: 'rgba(0,0,0,0.08)',
    borderWidth: 1,
    borderRadius: Spacing.four,
    padding: Platform.OS === 'web' ? Spacing.five : Spacing.four,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    overflow: 'hidden',
    alignItems: 'center',
  },
  heroCardWeb: {
    backdropFilter: 'none',
  },
  heroSection: {
    width: '100%',
    alignItems: 'center',
    gap: Spacing.three,
    marginTop: Spacing.two,
  },
  logoText: {
    textTransform: 'uppercase',
    letterSpacing: 4,
    color: '#8bd5ff',
    fontSize: Platform.OS === 'web' ? 16 : 14,
  },
  title: {
    textAlign: 'center',
    color: '#0f172a',
    fontSize: Platform.OS === 'web' ? 44 : 28,
    lineHeight: Platform.OS === 'web' ? 52 : 34,
    fontWeight: '700',
  },
  subTitle: {
    textAlign: 'center',
    color: '#475569',
    maxWidth: 640,
    fontSize: Platform.OS === 'web' ? 18 : 16,
    lineHeight: Platform.OS === 'web' ? 28 : 24,
    marginTop: Spacing.one,
  },
  buttonRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: Spacing.three,
    marginTop: Platform.OS === 'web' ? Spacing.four : Spacing.three,
  },
  primaryButton: {
    backgroundColor: '#8bd5ff',
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.five,
    borderRadius: Spacing.three,
    minWidth: 150,
    alignItems: 'center',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#8bd5ff',
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.five,
    borderRadius: Spacing.three,
    minWidth: 150,
    alignItems: 'center',
  },
  buttonText: {
    color: '#0f172a',
    fontWeight: '700',
  },
  secondaryText: {
    color: '#334155',
    fontWeight: '700',
  },
  logoImage: {
    width: 140,
    height: 42,
    resizeMode: 'contain',
  },
});
