import React, { useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";
import * as Speech from "expo-speech";
import { Button, Input, Text, YStack, ScrollView, H2 } from "tamagui";

type LapInfo = {
  driverName: string;
  currentLap: string;
  lastLapTime: string;
  bestLapTime: string;
};

const speakText = (text: string) => {
  Speech.speak(text, {
    language: "pl-PL",
    pitch: 1,
    rate: 1,
  });
};

const speakLapInfo = (lapInfo: LapInfo) => {
  const text = `${lapInfo.driverName}, aktualne okrążenie ${lapInfo.currentLap}, ostatnie okrążenie ${lapInfo.lastLapTime}, najlepsze okrążenie ${lapInfo.bestLapTime}.`;
  speakText(text);
};

export default function TabOneScreen() {
  const [driverName, setDriverName] = useState("");
  const [status, setStatus] = useState("Wpisz nazwisko i rozpocznij śledzenie");
  const [lapInfo, setLapInfo] = useState<LapInfo | null>(null);
  const [socket, setSocket] = useState<Socket | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  useEffect(() => {
    const newSocket = io("https://gokart-app-node-production.up.railway.app", {
      transports: ["websocket"],
      rejectUnauthorized: false,
    });

    newSocket.on("connect", () => console.log("✅ Socket connected"));
    newSocket.on("connect_error", (err) =>
      console.error("❌ Socket error:", err)
    );
    newSocket.on("disconnect", () => console.warn("⚠️ Socket disconnected"));

    newSocket.on("lapData", (data: LapInfo) => {
      setLapInfo(data);
      setStatus("🔁 Dane zaktualizowane");
      setLastUpdated(new Date().toISOString());
      speakLapInfo(data);
    });

    newSocket.on("driverNotFound", () => {
      setLapInfo(null);
      setStatus("❌ Kierowca nie znaleziony. Czekam...");
      setLastUpdated(null);
    });

    newSocket.on("error", (msg: string) => {
      setStatus(`⚠️ Błąd: ${msg}`);
      setLastUpdated(null);
    });

    setSocket(newSocket);

    return () => {
      newSocket.disconnect();
    };
  }, []);

  const startTracking = () => {
    if (!driverName.trim()) {
      setStatus("⚠️ Podaj imię i nazwisko");
      return;
    }
    if (!socket) {
      setStatus("⚠️ Brak połączenia z serwerem");
      return;
    }

    setStatus(`📡 Rozpoczynam śledzenie dla: ${driverName}`);
    setLapInfo(null);
    setLastUpdated(null);

    socket.emit("startTracking", driverName);
  };

  return (
    <YStack
      flex={1}
      bg="$background"
      justifyContent="center"
      alignItems="center"
      padding="$6"
    >
      <YStack width="100%" maxWidth={440} space="$4">
        <H2 textAlign="center">🏁 Karting Tracker</H2>

        <Input
          size="$5"
          placeholder="Imię i nazwisko kierowcy"
          value={driverName}
          onChangeText={setDriverName}
          clearButtonMode="while-editing"
          paddingVertical="$3"
          paddingHorizontal="$4"
          fontSize="$5"
          borderRadius="$4"
        />

        <Button size="$5" onPress={startTracking}>
          Start Tracking
        </Button>

        <Text color="$green10" fontSize="$4" fontWeight="600">
          {status}
        </Text>

        {lastUpdated && (
          <Text color="$gray10" fontSize="$3">
            Ostatnia aktualizacja: {new Date(lastUpdated).toLocaleTimeString()}
          </Text>
        )}

        {lapInfo && (
          <YStack space="$2" padding="$4" borderRadius="$4" bg="$gray2" mt="$4">
            <Text fontWeight="700" fontSize="$6">
              {lapInfo.driverName}
            </Text>
            <Text fontSize="$4">Aktualne okrążenie: {lapInfo.currentLap}</Text>
            <Text fontSize="$4">Ostatnie okrążenie: {lapInfo.lastLapTime}</Text>
            <Text fontSize="$4">
              Najlepsze okrążenie: {lapInfo.bestLapTime}
            </Text>
          </YStack>
        )}
      </YStack>
    </YStack>
  );
}
