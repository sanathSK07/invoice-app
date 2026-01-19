import { IconSymbol } from '@/components/ui/icon-symbol';
import { useAuth } from '@/context/auth';
import { StatusBar } from 'expo-status-bar';
import { Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginScreen() {
    const { authenticate } = useAuth();

    return (
        <SafeAreaView className="flex-1 bg-primary dark:bg-background-dark justify-center items-center p-6">
            <StatusBar style="light" />

            <View className="items-center mb-12">
                <View className="h-24 w-24 bg-accent rounded-3xl items-center justify-center mb-6 shadow-lg shadow-accent/50">
                    <IconSymbol name="doc.text.fill" size={48} color="white" />
                </View>
                <Text className="text-3xl font-bold text-white mb-2">SK Technology</Text>
                <Text className="text-gray-400 text-center">Secure Invoice Management</Text>
            </View>

            <View className="w-full max-w-sm gap-4">
                <TouchableOpacity
                    onPress={authenticate}
                    className="bg-white w-full py-4 rounded-2xl flex-row items-center justify-center gap-3 shadow-lg"
                >
                    <IconSymbol name="faceid" size={24} color="#0F172A" />
                    <Text className="text-primary font-bold text-lg">Login with Face ID</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    className="bg-primary-light/30 w-full py-4 rounded-2xl items-center border border-white/10"
                >
                    <Text className="text-white font-semibold">Use Passcode</Text>
                </TouchableOpacity>
            </View>

            <View className="absolute bottom-10">
                <Text className="text-gray-500 text-xs">Protected by Enterprise Grade Security</Text>
            </View>
        </SafeAreaView>
    );
}
