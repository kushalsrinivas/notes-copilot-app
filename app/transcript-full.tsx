import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from 'react-native';
import { useRouter } from 'expo-router';
import { AppTheme } from '@/constants/app-theme';
import { Ionicons } from '@expo/vector-icons';

const transcriptData = [
  { time: '00:00', text: 'Good morning class, today we\'ll be discussing Newton\'s Third Law of Motion.' },
  { time: '00:13', text: 'The teacher explains Newton\'s third law: for every action, there is an equal and opposite reaction.' },
  { time: '00:34', text: 'Let me give you a simple example. When you push against a wall, the wall pushes back with equal force.' },
  { time: '01:02', text: 'This is why action and reaction forces are so important in understanding how objects interact.' },
  { time: '01:28', text: 'Now, let\'s move to some practical demonstrations to make this concept clearer.' },
  { time: '02:15', text: 'As you can see from this skateboard experiment, when I throw this ball forward, I move backward.' },
  { time: '02:45', text: 'The force I applied to the ball is exactly equal to the force the ball applied to me, just in the opposite direction.' },
  { time: '03:20', text: 'Rockets work on this same principle. They expel gases downward at high velocity.' },
  { time: '03:45', text: 'And the reaction to that is the rocket being pushed upward. That\'s how we achieve space travel.' },
  { time: '04:12', text: 'Another common example is walking. When you walk, what do you think is happening?' },
  { time: '04:35', text: 'Your foot pushes backward on the ground, and the ground pushes your foot forward.' },
  { time: '05:00', text: 'Without the ground pushing back, you wouldn\'t be able to walk. Try walking on ice and you\'ll understand!' },
];

export default function TranscriptFullScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const handleBack = () => {
    router.back();
  };

  const filteredTranscript = transcriptData.filter((item) =>
    item.text.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={AppTheme.colors.black} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Transcript</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Audio Player */}
      <View style={styles.audioPlayer}>
        <TouchableOpacity>
          <Ionicons name="play-circle" size={40} color={AppTheme.colors.black} />
        </TouchableOpacity>
        <View style={styles.audioInfo}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '0%' }]} />
          </View>
          <Text style={styles.duration}>00:00 / 15:32</Text>
        </View>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={AppTheme.colors.darkGrey} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search transcript"
          placeholderTextColor={AppTheme.colors.darkGrey}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Ionicons name="close-circle" size={20} color={AppTheme.colors.darkGrey} />
          </TouchableOpacity>
        )}
      </View>

      {/* Transcript Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {filteredTranscript.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.transcriptItem,
              selectedTime === item.time && styles.transcriptItemSelected,
            ]}
            onPress={() => setSelectedTime(item.time)}
          >
            <Text style={styles.timestamp}>[{item.time}]</Text>
            <Text style={styles.transcriptText}>{item.text}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppTheme.colors.white,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: AppTheme.spacing.lg,
    paddingTop: AppTheme.spacing.xxl + AppTheme.spacing.md,
    paddingBottom: AppTheme.spacing.lg,
    borderBottomWidth: AppTheme.borderWidth.thin,
    borderBottomColor: AppTheme.colors.borderLight,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: AppTheme.fontSize.lg,
    fontWeight: AppTheme.fontWeight.bold,
    color: AppTheme.colors.black,
  },
  placeholder: {
    width: 40,
  },
  audioPlayer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: AppTheme.spacing.md,
    paddingHorizontal: AppTheme.spacing.lg,
    paddingVertical: AppTheme.spacing.md,
    borderBottomWidth: AppTheme.borderWidth.thin,
    borderBottomColor: AppTheme.colors.borderLight,
  },
  audioInfo: {
    flex: 1,
  },
  progressBar: {
    height: 4,
    backgroundColor: AppTheme.colors.grey,
    borderRadius: 2,
    marginBottom: AppTheme.spacing.xs,
  },
  progressFill: {
    height: '100%',
    backgroundColor: AppTheme.colors.black,
    borderRadius: 2,
  },
  duration: {
    fontSize: AppTheme.fontSize.xs,
    color: AppTheme.colors.darkGrey,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: AppTheme.spacing.sm,
    paddingHorizontal: AppTheme.spacing.lg,
    paddingVertical: AppTheme.spacing.md,
    borderBottomWidth: AppTheme.borderWidth.thin,
    borderBottomColor: AppTheme.colors.borderLight,
  },
  searchInput: {
    flex: 1,
    fontSize: AppTheme.fontSize.base,
    color: AppTheme.colors.black,
    padding: 0,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: AppTheme.spacing.lg,
    paddingVertical: AppTheme.spacing.md,
  },
  transcriptItem: {
    paddingVertical: AppTheme.spacing.md,
    paddingHorizontal: AppTheme.spacing.md,
    borderRadius: AppTheme.borderRadius.sm,
    marginBottom: AppTheme.spacing.xs,
  },
  transcriptItemSelected: {
    backgroundColor: AppTheme.colors.grey,
  },
  timestamp: {
    fontSize: AppTheme.fontSize.sm,
    fontWeight: AppTheme.fontWeight.semibold,
    color: AppTheme.colors.darkGrey,
    fontFamily: 'monospace',
    marginBottom: AppTheme.spacing.xs,
  },
  transcriptText: {
    fontSize: AppTheme.fontSize.base,
    color: AppTheme.colors.black,
    lineHeight: 24,
  },
});

