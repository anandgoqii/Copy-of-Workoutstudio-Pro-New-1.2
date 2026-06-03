
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors, Typography, Layout } from '../goqiiDesignSystem';

interface FilterBarProps {
  filters: string[];
  activeFilter: string;
  onFilterSelect: (filter: string) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ filters, activeFilter, onFilterSelect }) => {
  return (
    <ScrollView 
      horizontal 
      showsHorizontalScrollIndicator={false} 
      style={styles.scroll}
      contentContainerStyle={styles.container}
    >
      {filters.map((filter) => {
        const isActive = filter === activeFilter;
        return (
          <TouchableOpacity
            key={filter}
            onPress={() => onFilterSelect(filter)}
            style={[styles.button, isActive && styles.activeButton]}
          >
            <Text style={[styles.text, isActive && styles.activeText]}>
              {filter}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: {
    marginTop: 15,
    marginBottom: 10,
  },
  container: {
    paddingRight: 20,
    gap: 10,
  },
  button: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: Layout.radius10,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  activeButton: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  text: {
    fontSize: 9,
    fontWeight: '900',
    color: Colors.textLightGray,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  activeText: {
    color: Colors.white,
  },
});

export default FilterBar;
