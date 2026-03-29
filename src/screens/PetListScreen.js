import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { INITIAL_PETS } from '../data/petsData';
import PetListStyles from '../styles/PetListStyles';

const PetListScreen = ({ navigation }) => {
  const [pets, setPets] = useState([]);

  useEffect(() => {
    setPets(INITIAL_PETS);
  }, []);

  const handlePetPress = (pet) => {
    navigation.navigate('PetDetail', { pet });
  };

  const renderPetCard = ({ item }) => (
    <TouchableOpacity
      style={PetListStyles.card}
      onPress={() => handlePetPress(item)}
      activeOpacity={0.7}
    >
      <View style={PetListStyles.emojiContainer}>
        <Text style={PetListStyles.emoji}>{item.emoji}</Text>
      </View>
      <View style={PetListStyles.cardInfo}>
        <Text style={PetListStyles.petName}>{item.nombre}</Text>
        <Text style={PetListStyles.petSpecies}>{item.especie}</Text>
      </View>
      <Text style={PetListStyles.chevron}>›</Text>
    </TouchableOpacity>
  );

  const renderEmptyList = () => (
    <View style={PetListStyles.emptyContainer}>
      <Text style={PetListStyles.emptyEmoji}>🐾</Text>
      <Text style={PetListStyles.emptyText}>Sin mascotas registradas</Text>
      <Text style={PetListStyles.emptySubtext}>
        Usa la pestaña "Registrar" para agregar una
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={PetListStyles.container} edges={['bottom']}>
      <View style={PetListStyles.header}>
        <Text style={PetListStyles.headerTitle}>Mis Mascotas</Text>
        <Text style={PetListStyles.headerSubtitle}>
          {pets.length} {pets.length === 1 ? 'mascota' : 'mascotas'} registradas
        </Text>
      </View>
      <FlatList
        data={pets}
        keyExtractor={(item) => item.id}
        renderItem={renderPetCard}
        contentContainerStyle={PetListStyles.list}
        ListEmptyComponent={renderEmptyList}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

export default PetListScreen;
