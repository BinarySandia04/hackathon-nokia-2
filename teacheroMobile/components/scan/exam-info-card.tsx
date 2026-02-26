import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, Text, View } from 'react-native';

import { DesignTokens } from '@/constants/design-tokens';

export interface ExamInfo {
  code: string;
  room: string;
  startTime: string;
  status: string;
}

interface ExamInfoCardProps {
  exam: ExamInfo;
}

export function ExamInfoCard({ exam }: ExamInfoCardProps) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.card}>
        <View style={styles.cardTop}>
          <View style={styles.iconGroup}>
            <View style={styles.iconBg}>
              <Ionicons name="document-text-outline" size={18} color={DesignTokens.colors.primary} />
            </View>
            <View style={styles.labelGroup}>
              <Text style={styles.labelTop}>Current Exam</Text>
              <Text style={styles.labelValue}>{exam.code}</Text>
            </View>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{exam.status}</Text>
          </View>
        </View>

        <View style={styles.cardBottom}>
          <DataField label="Room" value={exam.room} />
          <DataField label="Start Time" value={exam.startTime} />
        </View>
      </View>
    </View>
  );
}

interface DataFieldProps {
  label: string;
  value: string;
}

function DataField({ label, value }: DataFieldProps) {
  return (
    <View style={styles.dataCol}>
      <Text style={styles.dataLabel}>{label}</Text>
      <Text style={styles.dataValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: DesignTokens.colors.background,
    paddingHorizontal: DesignTokens.spacing.md,
    paddingTop: DesignTokens.spacing.md,
    paddingBottom: 12,
  },
  card: {
    backgroundColor: DesignTokens.colors.white,
    borderWidth: 1,
    borderColor: DesignTokens.colors.border,
    borderRadius: DesignTokens.radius.card,
    padding: 18,
    shadowColor: DesignTokens.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 14,
    marginBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: DesignTokens.colors.borderLight,
  },
  iconGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconBg: {
    width: 34,
    height: 34,
    backgroundColor: DesignTokens.colors.primaryBg,
    borderRadius: DesignTokens.radius.icon,
    alignItems: 'center',
    justifyContent: 'center',
  },
  labelGroup: {
    gap: 1,
  },
  labelTop: {
    fontWeight: '700',
    fontSize: DesignTokens.fontSize.xs,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    color: DesignTokens.colors.textMuted,
  },
  labelValue: {
    fontVariant: ['tabular-nums'],
    fontWeight: '500',
    fontSize: DesignTokens.fontSize.lg,
    color: DesignTokens.colors.textDark,
  },
  badge: {
    backgroundColor: DesignTokens.colors.successBg,
    borderRadius: DesignTokens.radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  badgeText: {
    fontWeight: '500',
    fontSize: DesignTokens.fontSize.sm,
    color: DesignTokens.colors.successText,
  },
  cardBottom: {
    flexDirection: 'row',
  },
  dataCol: {
    flex: 1,
  },
  dataLabel: {
    fontWeight: '500',
    fontSize: DesignTokens.fontSize.sm,
    color: DesignTokens.colors.textMuted,
    marginBottom: 3,
  },
  dataValue: {
    fontVariant: ['tabular-nums'],
    fontWeight: '500',
    fontSize: DesignTokens.fontSize.md,
    color: DesignTokens.colors.textDark,
  },
});
