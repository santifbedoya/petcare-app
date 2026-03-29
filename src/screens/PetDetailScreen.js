import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import PetDetailStyles from '../styles/PetDetailStyles';

const PetDetailScreen = ({ route, navigation }) => {
  const { pet } = route.params;
  const { nombre, especie, raza, edad, peso, emoji } = pet;

  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    navigation.setOptions({ title: nombre });
  }, [route.params, navigation, nombre]);

  const toggleFavorite = () => {
    setIsFavorite((prev) => !prev);
  };

  return (
    <SafeAreaView style={PetDetailStyles.container} edges={['bottom']}>
      <ScrollView
        contentContainerStyle={PetDetailStyles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={PetDetailStyles.heroContainer}>
          <View style={PetDetailStyles.emojiCircle}>
            <Text style={PetDetailStyles.heroEmoji}>{emoji}</Text>
          </View>
          <Text style={PetDetailStyles.heroName}>{nombre}</Text>
          <Text style={PetDetailStyles.heroSpecies}>{especie}</Text>
          <TouchableOpacity
            style={[
              PetDetailStyles.favoriteButton,
              isFavorite && PetDetailStyles.favoriteButtonActive,
            ]}
            onPress={toggleFavorite}
            activeOpacity={0.7}
          >
            <Text style={PetDetailStyles.favoriteButtonText}>
              {isFavorite ? '❤️ Favorito' : '🤍 Agregar a favoritos'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={PetDetailStyles.card}>
          <Text style={PetDetailStyles.cardTitle}>Información</Text>

          <View style={PetDetailStyles.fieldRow}>
            <Text style={PetDetailStyles.fieldLabel}>Nombre</Text>
            <Text style={PetDetailStyles.fieldValue}>{nombre}</Text>
          </View>

          <View style={PetDetailStyles.fieldRow}>
            <Text style={PetDetailStyles.fieldLabel}>Especie</Text>
            <Text style={PetDetailStyles.fieldValue}>{especie}</Text>
          </View>

          <View style={PetDetailStyles.fieldRow}>
            <Text style={PetDetailStyles.fieldLabel}>Raza</Text>
            <Text style={PetDetailStyles.fieldValue}>{raza}</Text>
          </View>

          <View style={PetDetailStyles.fieldRow}>
            <Text style={PetDetailStyles.fieldLabel}>Edad</Text>
            <Text style={PetDetailStyles.fieldValue}>
              {edad} {edad === 1 ? 'año' : 'años'}
            </Text>
          </View>

          <View style={[PetDetailStyles.fieldRow, PetDetailStyles.fieldRowLast]}>
            <Text style={PetDetailStyles.fieldLabel}>Peso</Text>
            <Text style={PetDetailStyles.fieldValue}>{peso} kg</Text>
          </View>
        </View>

        <TouchableOpacity
          style={PetDetailStyles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.8}
        >
          <Text style={PetDetailStyles.backButtonText}>← Volver</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default PetDetailScreen;
