import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CARE_TIPS } from '../data/tipsData';
import TipsStyles from '../styles/TipsStyles';

const TipsScreen = () => {
  const [tips] = useState(CARE_TIPS);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % tips.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [tips.length]);

  useEffect(() => {
    console.log(`Consejo ${currentIndex + 1} de ${tips.length}`);
  }, [currentIndex, tips.length]);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % tips.length);
  };

  const currentTip = tips[currentIndex];

  return (
    <SafeAreaView style={TipsStyles.container} edges={['bottom']}>
      <View style={TipsStyles.content}>
        <View style={TipsStyles.header}>
          <Text style={TipsStyles.headerTitle}>Consejos</Text>
          <Text style={TipsStyles.headerSubtitle}>
            Cuida mejor a tu mascota
          </Text>
        </View>

        <View style={TipsStyles.card}>
          <View style={TipsStyles.tipEmojiContainer}>
            <Text style={TipsStyles.tipEmoji}>{currentTip.emoji}</Text>
          </View>
          <Text style={TipsStyles.tipTitle}>{currentTip.title}</Text>
          <Text style={TipsStyles.tipDescription}>{currentTip.description}</Text>
        </View>

        <View style={TipsStyles.progressContainer}>
          {tips.map((_, index) => (
            <View
              key={index}
              style={[
                TipsStyles.progressDot,
                index === currentIndex && TipsStyles.progressDotActive,
              ]}
            />
          ))}
        </View>

        <Text style={TipsStyles.positionText}>
          {currentIndex + 1} de {tips.length}
        </Text>

        <TouchableOpacity
          style={TipsStyles.nextButton}
          onPress={handleNext}
          activeOpacity={0.8}
        >
          <Text style={TipsStyles.nextButtonText}>Siguiente consejo →</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default TipsScreen;
