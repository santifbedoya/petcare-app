import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import RegisterPetStyles from '../styles/RegisterPetStyles';

const RegisterPetScreen = () => {
  const [name, setName] = useState('');
  const [species, setSpecies] = useState('');
  const [breed, setBreed] = useState('');
  const [age, setAge] = useState('');
  const [weight, setWeight] = useState('');
  const [isFormValid, setIsFormValid] = useState(false);

  useEffect(() => {
    const allFieldsFilled =
      name.trim().length > 0 &&
      species.trim().length > 0 &&
      breed.trim().length > 0 &&
      age.trim().length > 0 &&
      weight.trim().length > 0;

    setIsFormValid(allFieldsFilled);
  }, [name, species, breed, age, weight]);

  const handleRegister = () => {
    Alert.alert(
      'Mascota registrada',
      `Nombre: ${name}\nEspecie: ${species}\nRaza: ${breed}\nEdad: ${age} años\nPeso: ${weight} kg`,
      [{ text: 'Aceptar', style: 'default' }],
    );
  };

  const handleClear = () => {
    setName('');
    setSpecies('');
    setBreed('');
    setAge('');
    setWeight('');
  };

  return (
    <SafeAreaView style={RegisterPetStyles.container} edges={['bottom']}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={RegisterPetStyles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={RegisterPetStyles.header}>
            <Text style={RegisterPetStyles.headerTitle}>Registrar Mascota</Text>
            <Text style={RegisterPetStyles.headerSubtitle}>
              Completa todos los campos para registrar
            </Text>
          </View>

          <View style={RegisterPetStyles.card}>
            <View style={RegisterPetStyles.fieldGroup}>
              <Text style={RegisterPetStyles.label}>Nombre</Text>
              <TextInput
                style={RegisterPetStyles.input}
                value={name}
                onChangeText={setName}
                placeholder="Ej: Max"
                placeholderTextColor="#A0AEC0"
                returnKeyType="next"
              />
            </View>

            <View style={RegisterPetStyles.fieldGroup}>
              <Text style={RegisterPetStyles.label}>Especie</Text>
              <TextInput
                style={RegisterPetStyles.input}
                value={species}
                onChangeText={setSpecies}
                placeholder="Ej: Perro, Gato, Ave..."
                placeholderTextColor="#A0AEC0"
                returnKeyType="next"
              />
            </View>

            <View style={RegisterPetStyles.fieldGroup}>
              <Text style={RegisterPetStyles.label}>Raza</Text>
              <TextInput
                style={RegisterPetStyles.input}
                value={breed}
                onChangeText={setBreed}
                placeholder="Ej: Golden Retriever"
                placeholderTextColor="#A0AEC0"
                returnKeyType="next"
              />
            </View>

            <View style={RegisterPetStyles.fieldGroup}>
              <Text style={RegisterPetStyles.label}>Edad (años)</Text>
              <TextInput
                style={RegisterPetStyles.input}
                value={age}
                onChangeText={setAge}
                placeholder="Ej: 3"
                placeholderTextColor="#A0AEC0"
                keyboardType="numeric"
                returnKeyType="next"
              />
            </View>

            <View style={RegisterPetStyles.fieldGroupLast}>
              <Text style={RegisterPetStyles.label}>Peso (kg)</Text>
              <TextInput
                style={RegisterPetStyles.input}
                value={weight}
                onChangeText={setWeight}
                placeholder="Ej: 12.5"
                placeholderTextColor="#A0AEC0"
                keyboardType="decimal-pad"
                returnKeyType="done"
              />
            </View>
          </View>

          <View style={RegisterPetStyles.buttonRow}>
            <TouchableOpacity
              style={[
                RegisterPetStyles.registerButton,
                !isFormValid && RegisterPetStyles.registerButtonDisabled,
              ]}
              onPress={handleRegister}
              disabled={!isFormValid}
              activeOpacity={0.8}
            >
              <Text style={RegisterPetStyles.registerButtonText}>Registrar</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={RegisterPetStyles.clearButton}
              onPress={handleClear}
              activeOpacity={0.7}
            >
              <Text style={RegisterPetStyles.clearButtonText}>Limpiar</Text>
            </TouchableOpacity>
          </View>

          <Text
            style={[
              RegisterPetStyles.validationMessage,
              isFormValid && RegisterPetStyles.validationMessageReady,
            ]}
          >
            {isFormValid
              ? '✓ Formulario completo, listo para registrar'
              : 'Completa todos los campos para continuar'}
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default RegisterPetScreen;
