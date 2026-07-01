"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { ref, onValue, update } from "firebase/database";
import SensorCard from "@/components/SensorCard";

export default function Home() {
  const [sensor, setSensor] = useState({
    temperature: 0,
    humidity: 0,
    soil: 0,
    rain: false,
  });

  const [control, setControl] = useState({
    pump: false,
    servo: false,
    mode: "AUTO",
  });

  useEffect(() => {
    const sensorRef = ref(db, "sensor");
    const controlRef = ref(db, "control");

    onValue(sensorRef, (snapshot) => {
      if (snapshot.exists()) {
        setSensor(snapshot.val());
      }
    });

    onValue(controlRef, (snapshot) => {
      if (snapshot.exists()) {
        setControl(snapshot.val());
      }
    });
  }, []);

  // ======================
  // POMPA
  // ======================

  const pumpOn = () => {
    update(ref(db, "control"), {
      pump: true,
    });
  };

  const pumpOff = () => {
    update(ref(db, "control"), {
      pump: false,
    });
  };

  // ======================
  // SERVO
  // ======================

  const servoOpen = () => {
    update(ref(db, "control"), {
      servo: true,
    });
  };

  const servoClose = () => {
    update(ref(db, "control"), {
      servo: false,
    });
  };

  // ======================
  // MODE
  // ======================

  const autoMode = () => {
    update(ref(db, "control"), {
      mode: "AUTO",
    });
  };

  const manualMode = () => {
    update(ref(db, "control"), {
      mode: "MANUAL",
    });
  };

  return (
    <main className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-4xl font-bold mb-8 text-center">
        🍅 Smart Tomato Dashboard
      </h1>

      {/* SENSOR */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        <SensorCard
          title="Suhu"
          value={`${sensor.temperature} °C`}
          icon="🌡"
        />

        <SensorCard
          title="Kelembapan"
          value={`${sensor.humidity} %`}
          icon="💧"
        />

        <SensorCard
          title="Soil Moisture"
          value={`${sensor.soil} %`}
          icon="🌱"
        />

        <SensorCard
          title="Status Hujan"
          value={sensor.rain ? "Hujan" : "Tidak Hujan"}
          icon="🌧"
        />

      </div>

      {/* KONTROL */}

      <div className="grid md:grid-cols-3 gap-6 mt-10">

        {/* Pompa */}

        <div className="bg-white rounded-xl shadow-lg p-6">

          <h2 className="text-xl font-bold mb-4">
            💦 Pompa Air
          </h2>

          <p className="mb-4">
            Status :
            <span className="font-bold ml-2">
              {control.pump ? "🟢 ON" : "🔴 OFF"}
            </span>
          </p>

          <div className="flex gap-3">

            <button
              onClick={pumpOn}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
            >
              ON
            </button>

            <button
              onClick={pumpOff}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
            >
              OFF
            </button>

          </div>

        </div>

        {/* Servo */}

        <div className="bg-white rounded-xl shadow-lg p-6">

          <h2 className="text-xl font-bold mb-4">
            🏠 Atap Servo
          </h2>

          <p className="mb-4">
            Status :
            <span className="font-bold ml-2">
              {control.servo ? "Terbuka" : "Tertutup"}
            </span>
          </p>

          <div className="flex gap-3">

            <button
              onClick={servoOpen}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
            >
              Buka
            </button>

            <button
              onClick={servoClose}
              className="bg-gray-700 hover:bg-gray-800 text-white px-4 py-2 rounded-lg"
            >
              Tutup
            </button>

          </div>

        </div>

        {/* Mode */}

        <div className="bg-white rounded-xl shadow-lg p-6">

          <h2 className="text-xl font-bold mb-4">
            ⚙️ Mode
          </h2>

          <p className="mb-4">
            Mode :
            <span className="font-bold ml-2">
              {control.mode}
            </span>
          </p>

          <div className="flex gap-3">

            <button
              onClick={autoMode}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg"
            >
              AUTO
            </button>

            <button
              onClick={manualMode}
              className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg"
            >
              MANUAL
            </button>

          </div>

        </div>

      </div>

    </main>
  );
}