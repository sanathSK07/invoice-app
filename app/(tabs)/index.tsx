import { Link } from 'expo-router';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Dashboard() {
  return (
    <SafeAreaView className="flex-1 bg-gray-50 dark:bg-gray-900">
      <ScrollView className="p-4">
        <View className="flex-row justify-between items-center mb-6">
          <View>
            <Text className="text-gray-500 dark:text-gray-400 text-sm">Welcome back,</Text>
            <Text className="text-2xl font-bold text-gray-900 dark:text-white">SK Technology</Text>
          </View>
          <View className="h-10 w-10 bg-gray-200 rounded-full" />
        </View>

        {/* AI Action Card */}
        <View className="bg-indigo-600 rounded-2xl p-6 mb-6 shadow-lg shadow-indigo-200">
          <Text className="text-white text-lg font-bold mb-2">AI Invoice Generator</Text>
          <Text className="text-indigo-100 mb-4">Describe your invoice and let AI handle the rest.</Text>
          <Link href="/modal" asChild>
            <TouchableOpacity className="bg-white py-3 px-4 rounded-xl self-start">
              <Text className="text-indigo-600 font-bold">Try it now</Text>
            </TouchableOpacity>
          </Link>
        </View>

        {/* Stats */}
        <View className="flex-row gap-4 mb-6">
          <View className="flex-1 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm">
            <Text className="text-gray-500 text-xs mb-1">Total Revenue</Text>
            <Text className="text-xl font-bold text-gray-900 dark:text-white">$12,450</Text>
          </View>
          <View className="flex-1 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm">
            <Text className="text-gray-500 text-xs mb-1">Pending</Text>
            <Text className="text-xl font-bold text-orange-500">$3,200</Text>
          </View>
        </View>

        {/* Recent Invoices */}
        <View>
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-lg font-bold text-gray-900 dark:text-white">Recent Invoices</Text>
            <Link href="/(tabs)/explore" asChild>
              <TouchableOpacity>
                <Text className="text-indigo-600">View all</Text>
              </TouchableOpacity>
            </Link>
          </View>

          {[1, 2, 3].map((i) => (
            <View key={i} className="bg-white dark:bg-gray-800 p-4 rounded-xl mb-3 flex-row justify-between items-center shadow-sm">
              <View>
                <Text className="font-bold text-gray-900 dark:text-white">Client Name {i}</Text>
                <Text className="text-gray-500 text-xs">INV-00{i} • Due Tomorrow</Text>
              </View>
              <Text className="font-bold text-gray-900 dark:text-white">$450.00</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
