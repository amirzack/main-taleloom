import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import apiClient from "../utils/apiClient";
import { baseUrl } from "../utils/baseUrl";

const DebugOverlay = () => {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const testConnection = async () => {
    setLoading(true);
    setResult(null);
    try {
      const res = await apiClient.get("/user/auth/is-auth");
      setResult({ ok: true, status: res.status, data: JSON.stringify(res.data).slice(0, 100) });
    } catch (e) {
      setResult({
        ok: false,
        message: e?.message,
        code: e?.code,
        status: e?.response?.status,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ position: "absolute", bottom: 0, left: 0, right: 0, backgroundColor: "#000000cc", padding: 10, zIndex: 9999 }}>
      <Text style={{ color: "#aaa", fontSize: 10 }}>BASE URL: {baseUrl}</Text>
      <Pressable onPress={testConnection} style={{ backgroundColor: "#1d4ed8", borderRadius: 6, padding: 6, marginTop: 6 }}>
        <Text style={{ color: "#fff", fontSize: 12, textAlign: "center" }}>{loading ? "Testing..." : "Test Connection"}</Text>
      </Pressable>
      {result && (
        <ScrollView style={{ maxHeight: 100, marginTop: 6 }}>
          <Text style={{ color: result.ok ? "#4ade80" : "#f87171", fontSize: 11 }}>
            {result.ok
              ? `✓ OK (${result.status}): ${result.data}`
              : `✗ ${result.message} | code: ${result.code} | status: ${result.status}`}
          </Text>
        </ScrollView>
      )}
    </View>
  );
};

export default DebugOverlay;
