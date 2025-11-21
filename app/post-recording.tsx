import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { useRouter } from 'expo-router';
import { AppTheme } from '@/constants/app-theme';
import { Ionicons } from '@expo/vector-icons';

export default function PostRecordingScreen() {
  const router = useRouter();
  const [showDiscardModal, setShowDiscardModal] = useState(false);

  const handleUpload = () => {
    router.push('/processing');
  };

  const handleDiscard = () => {
    setShowDiscardModal(true);
  };

  const confirmDiscard = () => {
    setShowDiscardModal(false);
    router.push('/home');
  };

  const cancelDiscard = () => {
    setShowDiscardModal(false);
  };

  return (
    <View style={styles.container}>
      {/* Title */}
      <View style={styles.header}>
        <Text style={styles.title}>Session Recorded</Text>
      </View>

      {/* Audio Preview Card */}
      <View style={styles.audioCard}>
        <View style={styles.audioHeader}>
          <Ionicons name="play-circle-outline" size={32} color={AppTheme.colors.black} />
          <Text style={styles.timestamp}>00:15:32</Text>
        </View>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '0%' }]} />
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.buttonsContainer}>
        <TouchableOpacity style={styles.primaryButton} onPress={handleUpload}>
          <Text style={styles.primaryButtonText}>Upload Audio</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryButton} onPress={handleDiscard}>
          <Text style={styles.secondaryButtonText}>Discard</Text>
        </TouchableOpacity>
      </View>

      {/* Discard Confirmation Modal */}
      <Modal
        visible={showDiscardModal}
        transparent
        animationType="fade"
        onRequestClose={cancelDiscard}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Delete this recording?</Text>
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.modalButton}
                onPress={cancelDiscard}
              >
                <Text style={styles.modalButtonText}>No</Text>
              </TouchableOpacity>
              <View style={styles.modalButtonSeparator} />
              <TouchableOpacity
                style={styles.modalButton}
                onPress={confirmDiscard}
              >
                <Text style={[styles.modalButtonText, styles.modalButtonDanger]}>
                  Yes
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppTheme.colors.white,
    paddingHorizontal: AppTheme.spacing.lg,
  },
  header: {
    paddingTop: AppTheme.spacing.xxl + AppTheme.spacing.md,
    paddingBottom: AppTheme.spacing.xl,
  },
  title: {
    fontSize: AppTheme.fontSize.xxl,
    fontWeight: AppTheme.fontWeight.bold,
    color: AppTheme.colors.black,
  },
  audioCard: {
    borderWidth: AppTheme.borderWidth.thin,
    borderColor: AppTheme.colors.border,
    borderRadius: AppTheme.borderRadius.sm,
    padding: AppTheme.spacing.lg,
    marginBottom: AppTheme.spacing.xl,
  },
  audioHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: AppTheme.spacing.md,
  },
  timestamp: {
    fontSize: AppTheme.fontSize.lg,
    fontWeight: AppTheme.fontWeight.semibold,
    color: AppTheme.colors.black,
    marginLeft: AppTheme.spacing.md,
  },
  progressBar: {
    height: 2,
    backgroundColor: AppTheme.colors.grey,
    borderRadius: 1,
  },
  progressFill: {
    height: '100%',
    backgroundColor: AppTheme.colors.black,
    borderRadius: 1,
  },
  buttonsContainer: {
    gap: AppTheme.spacing.md,
  },
  primaryButton: {
    height: 56,
    backgroundColor: AppTheme.colors.black,
    borderRadius: AppTheme.borderRadius.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryButtonText: {
    fontSize: AppTheme.fontSize.lg,
    fontWeight: AppTheme.fontWeight.semibold,
    color: AppTheme.colors.white,
  },
  secondaryButton: {
    height: 56,
    backgroundColor: AppTheme.colors.white,
    borderWidth: AppTheme.borderWidth.thin,
    borderColor: AppTheme.colors.border,
    borderRadius: AppTheme.borderRadius.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  secondaryButtonText: {
    fontSize: AppTheme.fontSize.lg,
    fontWeight: AppTheme.fontWeight.semibold,
    color: AppTheme.colors.black,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: AppTheme.spacing.xxl,
  },
  modalContent: {
    width: '100%',
    backgroundColor: AppTheme.colors.white,
    borderRadius: AppTheme.borderRadius.sm,
    overflow: 'hidden',
  },
  modalTitle: {
    fontSize: AppTheme.fontSize.lg,
    fontWeight: AppTheme.fontWeight.semibold,
    color: AppTheme.colors.black,
    textAlign: 'center',
    paddingVertical: AppTheme.spacing.lg,
    paddingHorizontal: AppTheme.spacing.lg,
  },
  modalButtons: {
    flexDirection: 'row',
    borderTopWidth: AppTheme.borderWidth.thin,
    borderTopColor: AppTheme.colors.borderLight,
  },
  modalButton: {
    flex: 1,
    paddingVertical: AppTheme.spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalButtonSeparator: {
    width: AppTheme.borderWidth.thin,
    backgroundColor: AppTheme.colors.borderLight,
  },
  modalButtonText: {
    fontSize: AppTheme.fontSize.base,
    fontWeight: AppTheme.fontWeight.semibold,
    color: AppTheme.colors.black,
  },
  modalButtonDanger: {
    color: AppTheme.colors.red,
  },
});

