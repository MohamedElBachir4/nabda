import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { useAppSelector } from "../hooks/useRedux";

// Onboarding screens
import WelcomeScreen from "../screens/onboarding/WelcomeScreen";
import NameScreen from "../screens/onboarding/NameScreen";
import LMPDateScreen from "../screens/onboarding/LMPDateScreen";
import PregnancyHistoryScreen from "../screens/onboarding/PregnancyHistoryScreen";
import HealthInfoScreen from "../screens/onboarding/HealthInfoScreen";

// Main app screens
import DashboardScreen from "../screens/dashboard/DashboardScreen";
import PregnancyTrackingScreen from "../screens/tracking/PregnancyTrackingScreen";
import LibraryScreen from "../screens/library/LibraryScreen";
import ArticleDetailScreen from "../screens/library/ArticleDetailScreen";
import AppointmentsScreen from "../screens/appointments/AppointmentsScreen";
import BirthPrepScreen from "../screens/birthprep/BirthPrepScreen";
import MedicalRecordsScreen from "../screens/medical/MedicalRecordsScreen";

export type RootStackParamList = {
  Welcome: undefined;
  Name: undefined;
  LMPDate: undefined;
  PregnancyHistory: undefined;
  HealthInfo: undefined;
  Dashboard: undefined;
  PregnancyTracking: undefined;
  Library: undefined;
  ArticleDetail: { articleId: string };
  Appointments: undefined;
  BirthPrep: undefined;
  MedicalRecords: undefined;
  SymptomChecker: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  const onboardingCompleted = useAppSelector(
    (state) => state.user.onboardingCompleted,
  );

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          cardStyle: { backgroundColor: "#FFF5F5" },
        }}
      >
        {!onboardingCompleted ? (
          // Onboarding Stack
          <>
            <Stack.Screen name="Welcome" component={WelcomeScreen} />
            <Stack.Screen name="Name" component={NameScreen} />
            <Stack.Screen name="LMPDate" component={LMPDateScreen} />
            <Stack.Screen
              name="PregnancyHistory"
              component={PregnancyHistoryScreen}
            />
            <Stack.Screen name="HealthInfo" component={HealthInfoScreen} />
          </>
        ) : (
          // Main App Stack
          <>
            <Stack.Screen name="Dashboard" component={DashboardScreen} />
            <Stack.Screen
              name="PregnancyTracking"
              component={PregnancyTrackingScreen}
            />
            <Stack.Screen name="Library" component={LibraryScreen} />
            <Stack.Screen
              name="ArticleDetail"
              component={ArticleDetailScreen}
            />
            <Stack.Screen name="Appointments" component={AppointmentsScreen} />
            <Stack.Screen name="BirthPrep" component={BirthPrepScreen} />
            <Stack.Screen
              name="MedicalRecords"
              component={MedicalRecordsScreen}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
