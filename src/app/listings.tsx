import {ThemedView} from "@/components/themed-view";
import {ThemedText} from "@/components/themed-text";
import {ScrollView, View, StyleSheet, TouchableOpacity, ActivityIndicator} from "react-native";
import {BottomTabInset, MaxContentWidth, Spacing} from "@/constants/theme";
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {useState} from 'react';
import {supabase} from '@/utils/supabase';

export type ListingItem = {
  id: number;
  created_at: string | null;
  name: string | null;
  partner_name: string | null;
  email_address: string | null;
  phone_number: string | null;
  event_date: string | null;
  start_time: string | null;
  end_time: string | null;
  venue: string | null;
  indoors_outdoors: string | null;
  amplification: string | null;
  instruments: string[] | null;
  when: string | null;
  user_id: string | null;
};

export default function Listings(){
  const insets = useSafeAreaInsets();
  const [listings, setListings] = useState<ListingItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastLoaded, setLastLoaded] = useState<string | null>(null);

  async function reloadListings() {
    setLoading(true);
    setError(null);
    try {
      const { data, error: fetchError } = await supabase
        .from<ListingItem>('weddingstring')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50);

      if (fetchError) {
        setError(fetchError.message || 'Failed to load listings');
        setListings([]);
      } else {
        setListings(data ?? []);
        setLastLoaded(new Date().toLocaleTimeString());
      }
    } catch (err: any) {
      setError(err?.message || 'Unknown error while loading listings');
      setListings([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={[styles.page, {paddingBottom: insets.bottom + BottomTabInset}]}> 
      <ThemedView type="backgroundElement" style={styles.headerCard}>
        <ThemedText type="title" style={styles.title}>Client Booking Requests</ThemedText>
        <ThemedText type="small" style={styles.description}>
          Press reload to fetch the latest client booking requests from Supabase.
        </ThemedText>
        <TouchableOpacity style={styles.reloadButton} onPress={reloadListings} disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <ThemedText type="smallBold" style={styles.reloadText}>Reload bookings</ThemedText>
          )}
        </TouchableOpacity>
        {lastLoaded ? <ThemedText type="small">Last loaded at {lastLoaded}</ThemedText> : null}
        {error ? <ThemedText type="small" style={styles.errorText}>{error}</ThemedText> : null}
      </ThemedView>

      {listings.length === 0 ? (
        <ThemedView type="backgroundElement" style={styles.emptyCard}>
          <ThemedText type="small">No booking requests loaded yet. Tap Reload to fetch the latest client bookings.</ThemedText>
        </ThemedView>
      ) : (
        listings.map((item) => (
          <ThemedView key={item.id} type="backgroundElement" style={styles.listingCard}>
            <View style={styles.cardHeader}>
              <ThemedText type="smallBold">{item.name ?? 'Client booking'}</ThemedText>
              <View style={styles.headerRight}>
                <ThemedText type="small" style={styles.tag}>{item.event_date ? new Date(item.event_date).toLocaleDateString() : 'Date TBD'}</ThemedText>
                <ThemedText type="small" style={styles.mutedText}>{item.created_at ? new Date(item.created_at).toLocaleString() : ''}</ThemedText>
              </View>
            </View>

            <View style={styles.cardSection}>
              <ThemedText type="smallBold" style={styles.sectionHeader}>Contact Information</ThemedText>
              <View style={styles.fieldRow}>
                <ThemedText type="small" style={styles.fieldLabel}>Email address</ThemedText>
                <ThemedText type="small" style={styles.fieldValue}>{item.email_address ?? 'Not provided'}</ThemedText>
              </View>
              <View style={styles.fieldRow}>
                <ThemedText type="small" style={styles.fieldLabel}>Phone number</ThemedText>
                <ThemedText type="small" style={styles.fieldValue}>{item.phone_number ?? 'Not provided'}</ThemedText>
              </View>
            </View>

            <View style={styles.cardSection}>
              <ThemedText type="smallBold" style={styles.sectionHeader}>Event Details</ThemedText>
              <View style={styles.fieldRow}>
                <ThemedText type="small" style={styles.fieldLabel}>Partner's name</ThemedText>
                <ThemedText type="small" style={styles.fieldValue}>{item.partner_name ?? 'Not provided'}</ThemedText>
              </View>
              <View style={styles.fieldRow}>
                <ThemedText type="small" style={styles.fieldLabel}>Venue / location</ThemedText>
                <ThemedText type="small" style={styles.fieldValue}>{item.venue ?? 'Not provided'}</ThemedText>
              </View>
              <View style={styles.fieldRow}>
                <ThemedText type="small" style={styles.fieldLabel}>Start / end time</ThemedText>
                <ThemedText type="small" style={styles.fieldValue}>{item.start_time && item.end_time ? `${item.start_time} — ${item.end_time}` : 'Not specified'}</ThemedText>
              </View>
            </View>

            <View style={styles.cardSection}>
              <ThemedText type="smallBold" style={styles.sectionHeader}>Preferences</ThemedText>
              <View style={styles.fieldRow}>
                <ThemedText type="small" style={styles.fieldLabel}>Indoors / outdoors</ThemedText>
                <ThemedText type="small" style={styles.fieldValue}>{item.indoors_outdoors ?? 'Not specified'}</ThemedText>
              </View>
              <View style={styles.fieldRow}>
                <ThemedText type="small" style={styles.fieldLabel}>Needs amplification?</ThemedText>
                <ThemedText type="small" style={styles.fieldValue}>{item.amplification ?? 'Not specified'}</ThemedText>
              </View>
            </View>

            <View style={styles.cardSection}>
              <ThemedText type="smallBold" style={styles.sectionHeader}>Instruments Requested</ThemedText>
              <View style={styles.instrumentRow}>
                {(item.instruments ?? []).length > 0 ? (
                  (item.instruments ?? []).map((instrument) => (
                    <ThemedText key={instrument} type="small" style={styles.instrumentTag}>{instrument}</ThemedText>
                  ))
                ) : (
                  <ThemedText type="small">No instruments specified</ThemedText>
                )}
              </View>
            </View>

            <View style={styles.cardFooter}>
              <ThemedText type="small" style={styles.footerText}>Requested by {item.user_id ?? 'unknown user'}</ThemedText>
              <ThemedText type="small" style={styles.footerText}>When: {item.when ?? 'Not specified'}</ThemedText>
            </View>
          </ThemedView>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: {
    padding: Spacing.four,
    gap: Spacing.four,
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
  },
  headerCard: {
    padding: Spacing.four,
    borderRadius: Spacing.four,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  title: {
    marginBottom: Spacing.two,
    paddingTop:60,
    textAlign:"center",
  },
  description: {
    marginBottom: Spacing.three,
    textAlign:"center",
    opacity: 0.9,
  },
  reloadButton: {
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.four,
    borderRadius: Spacing.three,
    backgroundColor: '#1c7ed6',
    alignItems: 'center',
    marginBottom: Spacing.two,
  },
  reloadText: {
    color: '#fff',
  },
  errorText: {
    color: '#ff6b6b',
    marginTop: Spacing.one,
  },
  emptyCard: {
    padding: Spacing.four,
    borderRadius: Spacing.four,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  listingCard: {
    padding: Spacing.four,
    borderRadius: Spacing.four,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    marginBottom: Spacing.four,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: Spacing.two,
    marginBottom: Spacing.three,
  },
  headerRight: {
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: 4,
  },
  rowTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.two,
  },
  tag: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  mutedText: {
    opacity: 0.75,
  },
  cardSection: {
    paddingVertical: Spacing.two,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.08)',
    marginTop: Spacing.two,
  },
  sectionHeader: {
    marginBottom: Spacing.one,
  },
  fieldRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: Spacing.three,
    marginBottom: Spacing.one,
  },
  fieldLabel: {
    opacity: 0.85,
    flex: 1,
  },
  fieldValue: {
    flex: 1,
    textAlign: 'right',
    opacity: 0.95,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: Spacing.three,
    marginTop: Spacing.three,
  },
  footerText: {
    opacity: 0.75,
  },
  metaText: {
    opacity: 0.9,
    marginBottom: Spacing.two,
  },
  tagsRow: {
    flexDirection: 'row',
    gap: Spacing.two,
    flexWrap: 'wrap',
    marginBottom: Spacing.two,
  },
  badge: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: Spacing.three,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  sectionTitle: {
    marginBottom: Spacing.one,
  },
  instrumentRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.one,
    marginBottom: Spacing.two,
  },
  instrumentTag: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: Spacing.three,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  contactRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: Spacing.three,
    marginBottom: Spacing.two,
  },
  footerText: {
    opacity: 0.75,
    marginTop: Spacing.one,
  },
});
