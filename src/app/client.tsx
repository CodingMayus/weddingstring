
import React, {useState} from "react";
import {ThemedView} from "@/components/themed-view";
import {ThemedText} from "@/components/themed-text";
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
	TextInput,
	View,
	StyleSheet,
	ScrollView,
	TouchableOpacity,
	Text,
	Alert,
	KeyboardAvoidingView,
	Platform,
	Keyboard,
} from "react-native";
import { supabase } from '@/utils/supabase';
import { BottomTabInset, MaxContentWidth,Spacing } from "@/constants/theme";

const styles = StyleSheet.create({
	page: {
		padding: 16,
		width: '100%',
		alignSelf: 'center',
		maxWidth: MaxContentWidth,
	},
	card: {
		width: '100%',
		backgroundColor: 'transparent',
		padding: 14,
		marginBottom: 16,
		borderRadius: 10,
	},
	label: {
		marginBottom: 6,
	},
	input: {
		borderWidth: 1,
		borderColor: '#ccc',
		borderRadius: 8,
		paddingVertical: 12,
		paddingHorizontal: 10,
		marginBottom: 12,
		fontSize: 16,
	},
	row: {flexDirection: 'row', alignItems: 'center', marginBottom: 8, flexWrap: 'wrap'},
	option: {
		paddingVertical: 10,
		paddingHorizontal: 14,
		borderRadius: 8,
		borderWidth: 1,
		borderColor: '#ddd',
		marginRight: 8,
		marginBottom: 8,
		minWidth: 100,
		alignItems: 'center',
	},
	optionSelected: {backgroundColor: '#007AFF', borderColor: '#007AFF'},
	optionTextSelected: {color: '#fff'},
	checkboxRow: {flexDirection: 'row', flexWrap: 'wrap'},
	checkboxItem: {width: '100%', marginBottom: 8},
	submitButton: {
		backgroundColor: '#1ce31d',
		paddingVertical: 14,
		borderRadius: 10,
		alignItems: 'center',
		marginHorizontal: 16,
		marginBottom: 40,
	},
	submitText: {fontSize: 16, color: '#000'},
});

export type WeddingFormData = {
	yourName: string;
	partnerName: string;
	email: string;
	phone: string;
	date: string;
	musStart: string;
	musEnd: string;
	venue: string;
	guests: string;
	planner: "yes" | "no" | "me";
	indoorOutdoor: "indoors" | "outdoors" | "both";
	amplification: "yes" | "no" | "unsure";
	instruments: string[];
	performanceType: string;
};

const INSTRUMENT_OPTIONS = [
	"Solo Harp",
	"String Duo (Violin & Cello)",
	"String Trio (Violin, Viola, & Cello)",
	"String Quartet",
	"Violin & Harp",
	"Cello & Harp",
	"String Duo & Harp",
	"String Trio & Harp",
	"String Quartet & Harp",
	"Full String Orchestra",
	"Solo Saxophone",
	"Electric Violin",
	"Solo Guitar",
	"Solo Piano",
	"Solo Voice",
	"Violin & Piano Duo",
	"Cello & Piano Duo",
];


async function store_supabase_db(formData: WeddingFormData) {
	try {
		const payload = {
			name: formData.yourName,
			partner_name: formData.partnerName,
			email_address: formData.email,
			phone_number: formData.phone,
			event_date: formData.date || null,
			start_time: formData.musStart || null,
			end_time: formData.musEnd || null,
			venue: formData.venue,
			indoors_outdoors: formData.indoorOutdoor,
			amplification: formData.amplification,
			instruments: formData.instruments,
			"when": formData.performanceType,
			user_id: null,
		};

		const { data, error } = await supabase.from('weddingstring').insert([payload]);
		if (error) {
			console.error('Supabase insert error', error);
			Alert.alert('Submission failed', error.message || 'Unknown error');
			return { error };
		}
		console.log('Supabase insert success', data);
		Alert.alert('Submitted', 'Thanks — we received your request.');
		return { data };
	} catch (err: any) {
		console.error('store_supabase_db unexpected error', err);
		Alert.alert('Submission error', err.message || String(err));
		return { error: err };
	}
}

export default function Client(){

    //safety-nets
    const safeAreaInsets = useSafeAreaInsets();
	const insets = {
		...safeAreaInsets,
		top: safeAreaInsets.top + Spacing.three+90,
		bottom: safeAreaInsets.bottom + BottomTabInset + Spacing.three,
	};


	// Contact
	const [yourName, setYourName] = useState("");
	const [partnerName, setPartnerName] = useState("");
	const [email, setEmail] = useState("");
	const [phone, setPhone] = useState("");

	// Event details
	const [date, setDate] = useState("");
	const [musStart, setMusStart] = useState("");
	const [musEnd, setMusEnd] = useState("");
	const [venue, setVenue] = useState("");
	const [guests, setGuests] = useState("");
	const [planner, setPlanner] = useState<"yes" | "no" | "me">("no");
	const [indoorOutdoor, setIndoorOutdoor] = useState<"indoors"|"outdoors"|"both">("indoors");
	const [amplification, setAmplification] = useState<"yes"|"no"|"unsure">("unsure");

	// Instruments
	const [instruments, setInstruments] = useState<string[]>([]);

	function toggleInstrument(name: string){
		setInstruments(prev => prev.includes(name) ? prev.filter(x=>x!==name) : [...prev, name]);
	}

	const [performanceType, setPerformanceType] = useState<string>("");

	function handleSubmit() {
		const formData: WeddingFormData = {
			yourName,
			partnerName,
			email,
			phone,
			date,
			musStart,
			musEnd,
			venue,
			guests,
			planner,
			indoorOutdoor,
			amplification,
			instruments,
			performanceType,
		};
		store_supabase_db(formData);
	}

	return (
		<KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{flex:1}} keyboardVerticalOffset={80}>
			<ScrollView keyboardShouldPersistTaps='handled' contentContainerStyle={[styles.page, {paddingBottom: insets.bottom, paddingTop: insets.top}] }>
				<View style={styles.card}>
				<ThemedText type="smallBold" style={styles.label}>Contact Information</ThemedText>
				<ThemedText style={styles.label}>Your Name (First & Last)</ThemedText>
				<TextInput style={styles.input} placeholder="John Smith" value={yourName} onChangeText={setYourName} />

				<ThemedText style={styles.label}>Your Partner's Name (First & Last)</ThemedText>
				<TextInput style={styles.input} placeholder="Jane Smith" value={partnerName} onChangeText={setPartnerName} />

				<ThemedText style={styles.label}>Email Address</ThemedText>
				<TextInput style={styles.input} placeholder="your.email@example.com" keyboardType="email-address" value={email} onChangeText={setEmail} />

				<ThemedText style={styles.label}>Phone Number</ThemedText>
				<TextInput style={styles.input} placeholder="(555) 123-4567" keyboardType="phone-pad" value={phone} onChangeText={setPhone} />
			</View>

			<View style={styles.card}>
				<ThemedText type="smallBold" style={styles.label}>Event Details</ThemedText>
				<ThemedText style={styles.label}>Date (yyyy-mm-dd)</ThemedText>
				<TextInput style={styles.input} placeholder="2026-12-31" value={date} onChangeText={setDate} />

				<ThemedText style={styles.label}>Musicians Start Time</ThemedText>
				<TextInput style={styles.input} placeholder="e.g., 15:00" value={musStart} onChangeText={setMusStart} />

				<ThemedText style={styles.label}>Musicians End Time</ThemedText>
				<TextInput style={styles.input} placeholder="e.g., 17:00" value={musEnd} onChangeText={setMusEnd} />

				<ThemedText style={styles.label}>Venue / Location</ThemedText>
				<TextInput style={styles.input} placeholder="Search for venue or enter address..." value={venue} onChangeText={setVenue} />

				<ThemedText style={styles.label}>Number of Guests (Approximate)</ThemedText>
				<TextInput style={styles.input} placeholder="e.g., 100-150" value={guests} onChangeText={setGuests} />

				<ThemedText style={styles.label}>Do you have a wedding planner?</ThemedText>
				<View style={styles.row}>
					<TouchableOpacity style={[styles.option, planner==="yes"?styles.optionSelected:null]} onPress={()=>setPlanner("yes")}> 
						<Text style={planner==="yes"?styles.optionTextSelected:undefined}>Yes</Text>
					</TouchableOpacity>
					<TouchableOpacity style={[styles.option, planner==="no"?styles.optionSelected:null]} onPress={()=>setPlanner("no")}> 
						<Text style={planner==="no"?styles.optionTextSelected:undefined}>No</Text>
					</TouchableOpacity>
					<TouchableOpacity style={[styles.option, planner==="me"?styles.optionSelected:null]} onPress={()=>setPlanner("me")}> 
						<Text style={planner==="me"?styles.optionTextSelected:undefined}>I am the wedding planner!</Text>
					</TouchableOpacity>
				</View>

				<ThemedText style={styles.label}>Is your wedding indoors or outdoors?</ThemedText>
				<View style={styles.row}>
					<TouchableOpacity style={[styles.option, indoorOutdoor==="indoors"?styles.optionSelected:null]} onPress={()=>setIndoorOutdoor("indoors")}>
						<Text style={indoorOutdoor==="indoors"?styles.optionTextSelected:undefined}>Indoors</Text>
					</TouchableOpacity>
					<TouchableOpacity style={[styles.option, indoorOutdoor==="outdoors"?styles.optionSelected:null]} onPress={()=>setIndoorOutdoor("outdoors")}>
						<Text style={indoorOutdoor==="outdoors"?styles.optionTextSelected:undefined}>Outdoors</Text>
					</TouchableOpacity>
					<TouchableOpacity style={[styles.option, indoorOutdoor==="both"?styles.optionSelected:null]} onPress={()=>setIndoorOutdoor("both")}>
						<Text style={indoorOutdoor==="both"?styles.optionTextSelected:undefined}>Both!</Text>
					</TouchableOpacity>
				</View>

				<ThemedText style={styles.label}>Do you need amplification?</ThemedText>
				<View style={styles.row}>
					<TouchableOpacity style={[styles.option, amplification==="yes"?styles.optionSelected:null]} onPress={()=>setAmplification("yes")}>
						<Text style={amplification==="yes"?styles.optionTextSelected:undefined}>Yes</Text>
					</TouchableOpacity>
					<TouchableOpacity style={[styles.option, amplification==="no"?styles.optionSelected:null]} onPress={()=>setAmplification("no")}>
						<Text style={amplification==="no"?styles.optionTextSelected:undefined}>No</Text>
					</TouchableOpacity>
					<TouchableOpacity style={[styles.option, amplification==="unsure"?styles.optionSelected:null]} onPress={()=>setAmplification("unsure")}>
						<Text style={amplification==="unsure"?styles.optionTextSelected:undefined}>Not sure yet</Text>
					</TouchableOpacity>
				</View>
			</View>

			<View style={styles.card}>
				<ThemedText type="smallBold" style={styles.label}>Instruments Requested</ThemedText>
				<ThemedText style={styles.label}>Select all that you're interested in</ThemedText>
				<View style={styles.checkboxRow}>
					{INSTRUMENT_OPTIONS.map(opt=> (
						<TouchableOpacity key={opt} onPress={()=>toggleInstrument(opt)} style={[styles.checkboxItem, {padding:6}]}> 
							<View style={{flexDirection:"row", alignItems:"center"}}>
								<View style={{width:18, height:18, borderWidth:1, borderColor:'#888', marginRight:8, backgroundColor: instruments.includes(opt)?'#007AFF':'transparent'}} />
								<Text>{opt}</Text>
							</View>
						</TouchableOpacity>
					))}
				</View>

				<ThemedText style={[styles.label, {marginTop:10}]}>When would you like us to perform?</ThemedText>
				<View style={styles.row}>
				<TouchableOpacity style={[styles.option, performanceType === 'Engagement' ? styles.optionSelected : null]} onPress={() => setPerformanceType('Engagement')}><Text style={performanceType === 'Engagement' ? styles.optionTextSelected : undefined}>Engagement</Text></TouchableOpacity>
				<TouchableOpacity style={[styles.option, performanceType === 'Wedding' ? styles.optionSelected : null]} onPress={() => setPerformanceType('Wedding')}><Text style={performanceType === 'Wedding' ? styles.optionTextSelected : undefined}>Wedding</Text></TouchableOpacity>
				<TouchableOpacity style={[styles.option, performanceType === 'Prelude' ? styles.optionSelected : null]} onPress={() => setPerformanceType('Prelude')}><Text style={performanceType === 'Prelude' ? styles.optionTextSelected : undefined}>Prelude</Text></TouchableOpacity>
			</View>
		</View>
				<TouchableOpacity style={styles.submitButton} onPress={() => { Keyboard.dismiss(); handleSubmit(); }}>
					<Text style={styles.submitText}>Submit</Text>
				</TouchableOpacity>
			</ScrollView>
		</KeyboardAvoidingView>
	);
}