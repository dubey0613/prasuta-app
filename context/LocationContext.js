import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Location from "expo-location";
import React, {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
} from "react";
import HELPLINES from "../data/helplines";

const LocationContext = createContext({
  stateCode: null,
  setStateCode: () => {},
  contacts: HELPLINES.default,
  detecting: false,
});

// Reverse-geocode result "region" / "subregion" → our state code mapping.
// expo-location returns the full name; we map to our short codes.
const REGION_MAP = {
  "andhra pradesh": "AP",
  "arunachal pradesh": "AR",
  assam: "AS",
  bihar: "BR",
  chhattisgarh: "CG",
  delhi: "DL",
  "nct of delhi": "DL",
  "new delhi": "DL",
  goa: "GA",
  gujarat: "GJ",
  haryana: "HR",
  "himachal pradesh": "HP",
  jharkhand: "JH",
  karnataka: "KA",
  kerala: "KL",
  "madhya pradesh": "MP",
  maharashtra: "MH",
  manipur: "MN",
  meghalaya: "ML",
  mizoram: "MZ",
  nagaland: "NL",
  odisha: "OD",
  orissa: "OD",
  punjab: "PB",
  rajasthan: "RJ",
  sikkim: "SK",
  "tamil nadu": "TN",
  telangana: "TS",
  tripura: "TR",
  "uttar pradesh": "UP",
  uttarakhand: "UK",
  "west bengal": "WB",
};

function regionToCode(regionName) {
  if (!regionName) return null;
  return REGION_MAP[regionName.toLowerCase().trim()] ?? null;
}

export function LocationProvider({ children }) {
  const [stateCode, setStateCodeRaw] = useState(null);
  const [detecting, setDetecting] = useState(false);

  // Persist manual override
  const setStateCode = useCallback(async (code) => {
    setStateCodeRaw(code);
    try {
      if (code) {
        await AsyncStorage.setItem("userState", code);
      } else {
        await AsyncStorage.removeItem("userState");
      }
    } catch (e) {
      // ignore
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function detect() {
      // 1. Check for a saved manual override
      try {
        const saved = await AsyncStorage.getItem("userState");
        if (saved && HELPLINES[saved]) {
          if (!cancelled) setStateCodeRaw(saved);
          return;
        }
      } catch (e) {
        // ignore
      }

      // 2. Try GPS detection
      setDetecting(true);
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") {
          setDetecting(false);
          return;
        }

        const loc = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Low,
        });

        const [geo] = await Location.reverseGeocodeAsync({
          latitude: loc.coords.latitude,
          longitude: loc.coords.longitude,
        });

        if (geo && !cancelled) {
          const code = regionToCode(geo.region) || regionToCode(geo.subregion);
          if (code) {
            setStateCodeRaw(code);
            await AsyncStorage.setItem("userState", code);
          }
        }
      } catch (e) {
        // GPS failed — fall back to default
      } finally {
        if (!cancelled) setDetecting(false);
      }
    }

    detect();
    return () => {
      cancelled = true;
    };
  }, []);

  const contacts = HELPLINES[stateCode] || HELPLINES.default;

  return (
    <LocationContext.Provider
      value={{ stateCode, setStateCode, contacts, detecting }}
    >
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  return useContext(LocationContext);
}

export default LocationProvider;
