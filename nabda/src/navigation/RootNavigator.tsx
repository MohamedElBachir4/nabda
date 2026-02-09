import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { useAppSelector } from "../hooks/useRedux";

// Import screens (will create these next)
import WelcomeScreen from "../screens/onboarding/WelcomeScreen";
import NameScreen from "../screens/onboarding/NameScreen";
import LMPDateScreen from "../screens/onboarding/LMPDateScreen";
import PregnancyHistoryScreen from "../screens/onboarding/PregnancyHistoryScreen";
import HealthInfoScreen from "../screens/onboarding/HealthInfoScreen";
import DashboardScreen from "../screens/dashboard/DashboardScreen";

export type RootStackParamList = {
  Welcome: undefined;
  Name: undefined;
  LMPDate: undefined;
  PregnancyHistory: undefined;
  HealthInfo: undefined;
  Dashboard: undefined;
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
          <Stack.Screen name="Dashboard" component={DashboardScreen} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
