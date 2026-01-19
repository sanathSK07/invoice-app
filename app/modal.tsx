import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { ActivityIndicator, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function AIInvoiceGenerator() {
  const [prompt, setPrompt] = useState('Invoice to 49 Silverstone Building for Web Development Services');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleGenerate = () => {
    setLoading(true);
    // Mock AI generation
    setTimeout(() => {
      setLoading(false);
      // Parse mock data from prompt (very simple mock)
      const to = prompt.includes('49 Silverstone') ? '49 Silverstone Building' : 'Client Name';

      router.push({
        pathname: "/invoice/[id]",
        params: { id: 'INV-2026-001', to: to, from: 'SK Technology' }
      });
    }, 1500);
  };

  return (
    <View className="flex-1 bg-gray-50 dark:bg-gray-900 p-6">
      <StatusBar style="light" />
      <Text className="text-2xl font-bold text-gray-900 dark:text-white mb-2">AI Invoice Generator</Text>
      <Text className="text-gray-500 mb-6">Describe the invoice you want to create.</Text>

      <View className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm mb-6">
        <TextInput
          className="text-gray-900 dark:text-white text-lg h-40"
          multiline
          placeholder="E.g. Bill Acme Corp $1,200 for Website Redesign. Due in 14 days."
          placeholderTextColor="#9CA3AF"
          value={prompt}
          onChangeText={setPrompt}
          textAlignVertical="top"
        />
      </View>

      <TouchableOpacity
        onPress={handleGenerate}
        disabled={loading || !prompt}
        className={`py-4 rounded-xl items-center justify-center shadow-lg ${loading || !prompt ? 'bg-indigo-300' : 'bg-indigo-600 shadow-indigo-300'
          }`}
      >
        {loading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text className="text-white font-bold text-lg">Generate Invoice</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}
