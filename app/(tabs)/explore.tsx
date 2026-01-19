import { IconSymbol } from '@/components/ui/icon-symbol';
import { ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function InvoicesScreen() {
  return (
    <SafeAreaView className="flex-1 bg-gray-50 dark:bg-gray-900">
      <View className="p-4 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
        <Text className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Invoices</Text>
        <View className="flex-row gap-2">
          <View className="flex-1 bg-gray-100 dark:bg-gray-800 rounded-xl px-4 py-2 flex-row items-center">
            <IconSymbol name="magnifyingglass" size={20} color="#9CA3AF" />
            <TextInput
              placeholder="Search invoices..."
              className="flex-1 ml-2 text-gray-900 dark:text-white"
              placeholderTextColor="#9CA3AF"
            />
          </View>
          <TouchableOpacity className="bg-gray-100 dark:bg-gray-800 p-3 rounded-xl">
            <IconSymbol name="slider.horizontal.3" size={20} color="#4B5563" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView className="flex-1 p-4">
        {[1, 2, 3, 4, 5].map((i) => (
          <TouchableOpacity key={i} className="bg-white dark:bg-gray-800 p-4 rounded-xl mb-3 shadow-sm">
            <View className="flex-row justify-between items-start mb-2">
              <View>
                <Text className="font-bold text-gray-900 dark:text-white text-lg">Client Name {i}</Text>
                <Text className="text-gray-500 text-sm">INV-00{i}</Text>
              </View>
              <View className={`px-2 py-1 rounded-full ${i % 2 === 0 ? 'bg-green-100' : 'bg-orange-100'}`}>
                <Text className={`text-xs font-bold ${i % 2 === 0 ? 'text-green-700' : 'text-orange-700'}`}>
                  {i % 2 === 0 ? 'PAID' : 'PENDING'}
                </Text>
              </View>
            </View>
            <View className="flex-row justify-between items-center mt-2">
              <Text className="text-gray-500 text-sm">Due Jan {10 + i}, 2026</Text>
              <Text className="font-bold text-gray-900 dark:text-white text-lg">$450.00</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <TouchableOpacity className="absolute bottom-6 right-6 bg-indigo-600 h-14 w-14 rounded-full items-center justify-center shadow-lg shadow-indigo-300">
        <IconSymbol name="plus" size={30} color="white" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}
