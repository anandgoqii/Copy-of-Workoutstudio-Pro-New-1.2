
import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Colors, Typography, Layout } from '../goqiiDesignSystem';

interface CalendarStripProps {
  selectedDate: Date;
  onSelect: (date: Date) => void;
}

const CalendarStrip: React.FC<CalendarStripProps> = ({ selectedDate, onSelect }) => {
  const formattedDate = selectedDate.toLocaleDateString('en-US', { 
    weekday: 'long', 
    month: 'short', 
    day: 'numeric' 
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.dateSelector}>
          <Text style={styles.calendarIcon}>calendar_today</Text>
          <Text style={styles.dateText}>{formattedDate}</Text>
          <Text style={styles.chevronIcon}>expand_more</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.todayBtn, selectedDate.toDateString() === new Date().toDateString() && styles.activeToday]}
          onPress={() => onSelect(new Date())}
        >
          <Text style={[styles.icon, selectedDate.toDateString() === new Date().toDateString() && {color: Colors.primary}]}>today</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 15,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderBottomWidth: 1,
    borderBottomColor: Colors.separator,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dateSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: Layout.fullRadius,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  calendarIcon: {
    fontFamily: 'Material Icons Round',
    fontSize: 18,
    color: Colors.primary,
    marginRight: 8,
  },
  dateText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textPrimary,
    textTransform: 'uppercase',
  },
  chevronIcon: {
    fontFamily: 'Material Icons Round',
    fontSize: 18,
    color: Colors.textLightGray,
    marginLeft: 5,
  },
  todayBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeToday: {
    backgroundColor: Colors.primary + '1A',
    borderColor: Colors.primary,
  },
  icon: {
    fontFamily: 'Material Icons Round',
    fontSize: 20,
    color: Colors.textLightGray,
  }
});

export default CalendarStrip;
