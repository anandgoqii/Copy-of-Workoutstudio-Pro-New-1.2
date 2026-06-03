
import React from 'react';
import { View, TextInput, StyleSheet, Text } from 'react-native';
import { Colors, Layout } from '../goqiiDesignSystem';

const SearchBar: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>search</Text>
      <TextInput 
        placeholder="Search programs or movements..."
        placeholderTextColor={Colors.textLightGray}
        style={styles.input}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Layout.radius,
    paddingHorizontal: 15,
    height: 54,
    marginVertical: 10,
  },
  icon: {
    fontFamily: 'Material Icons Round',
    fontSize: 22,
    color: Colors.textLightGray,
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: Colors.textPrimary,
    // Fix: Removed non-standard 'outlineStyle' property which is not supported in React Native's TextStyle and caused TypeScript errors.
  }
});

export default SearchBar;
