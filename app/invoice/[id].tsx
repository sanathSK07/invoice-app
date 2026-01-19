import { IconSymbol } from '@/components/ui/icon-symbol';
import * as Print from 'expo-print';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import * as Sharing from 'expo-sharing';
import { useState } from 'react';
import { Alert, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function InvoiceDetails() {
    const { id, to, from, total } = useLocalSearchParams();
    const router = useRouter();
    const [isEditing, setIsEditing] = useState(false);

    // Initialize state with mock data or params
    const [invoiceData, setInvoiceData] = useState({
        id: id || 'INV-001',
        from: from || 'SK Technology',
        fromSubtitle: 'Tech Solutions Provider',
        to: to || '49 Silverstone Building',
        clientId: 'CL-8832',
        date: 'Jan 18, 2026',
        due: 'Feb 01, 2026',
        items: [
            { desc: 'Software Development Services', qty: 1, price: 2500.00 },
            { desc: 'Server Maintenance', qty: 1, price: 150.00 },
        ],
        status: 'PENDING',
        enableTax: false,
        taxRate: 10
    });

    // Calculate total dynamically
    const subtotal = invoiceData.items.reduce((sum, item) => sum + (item.qty * item.price), 0);
    const taxAmount = invoiceData.enableTax ? (subtotal * invoiceData.taxRate / 100) : 0;
    const grandTotal = subtotal + taxAmount;

    const updateItem = (index: number, field: string, value: string | number) => {
        const newItems = [...invoiceData.items];
        newItems[index] = { ...newItems[index], [field]: value };
        setInvoiceData({ ...invoiceData, items: newItems });
    };

    const generateHTML = () => {
        return `
            <html>
            <head>
                <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no" />
                <style>
                    body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; padding: 40px; color: #333; }
                    .header { display: flex; justify-content: space-between; margin-bottom: 40px; }
                    .title { font-size: 32px; font-weight: bold; color: #4F46E5; }
                    .subtitle { color: #666; font-size: 14px; margin-top: 5px; }
                    .invoice-info { text-align: right; }
                    .section { margin-bottom: 30px; }
                    .label { font-size: 10px; text-transform: uppercase; color: #888; letter-spacing: 1px; margin-bottom: 5px; }
                    .value { font-size: 16px; font-weight: bold; }
                    .table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                    .table th { text-align: left; padding: 10px; border-bottom: 2px solid #eee; color: #888; font-size: 12px; text-transform: uppercase; }
                    .table td { padding: 15px 10px; border-bottom: 1px solid #eee; }
                    .total-row td { border-top: 2px solid #333; border-bottom: none; font-weight: bold; font-size: 18px; padding-top: 20px; }
                    .subtotal-row td { border-bottom: none; font-size: 14px; color: #666; padding-top: 10px; padding-bottom: 5px; }
                    .footer { margin-top: 50px; text-align: center; color: #888; font-size: 12px; }
                </style>
            </head>
            <body>
                <div class="header">
                    <div>
                        <div class="title">${invoiceData.from}</div>
                        <div class="subtitle">${invoiceData.fromSubtitle}</div>
                    </div>
                    <div class="invoice-info">
                        <div class="value">INVOICE #${invoiceData.id}</div>
                        <div class="subtitle">Date: ${invoiceData.date}</div>
                        <div class="subtitle">Due: ${invoiceData.due}</div>
                    </div>
                </div>

                <div class="section">
                    <div class="label">BILL TO</div>
                    <div class="value">${invoiceData.to}</div>
                    <div class="subtitle">Client ID: ${invoiceData.clientId}</div>
                </div>

                <table class="table">
                    <thead>
                        <tr>
                            <th>Description</th>
                            <th>Qty</th>
                            <th style="text-align: right;">Price</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${invoiceData.items.map(item => `
                            <tr>
                                <td>${item.desc}</td>
                                <td>${item.qty}</td>
                                <td style="text-align: right;">$${item.price.toFixed(2)}</td>
                            </tr>
                        `).join('')}
                        ${invoiceData.enableTax ? `
                            <tr class="subtotal-row">
                                <td colspan="2" style="text-align: right;">Subtotal</td>
                                <td style="text-align: right;">$${subtotal.toFixed(2)}</td>
                            </tr>
                            <tr class="subtotal-row">
                                <td colspan="2" style="text-align: right;">Tax (${invoiceData.taxRate}%)</td>
                                <td style="text-align: right;">$${taxAmount.toFixed(2)}</td>
                            </tr>
                        ` : ''}
                        <tr class="total-row">
                            <td colspan="2">Total</td>
                            <td style="text-align: right;">$${grandTotal.toFixed(2)}</td>
                        </tr>
                    </tbody>
                </table>

                <div class="footer">
                    Thank you for your business!
                </div>
            </body>
            </html>
        `;
    };

    // ... (keep existing handlers)

    // In the return JSX, replace the Total section:

    const handleShare = async () => {
        try {
            const html = generateHTML();
            const { uri } = await Print.printToFileAsync({ html });

            await Sharing.shareAsync(uri, {
                UTI: '.pdf',
                mimeType: 'application/pdf',
                dialogTitle: `Share Invoice ${invoiceData.id}`
            });
        } catch (error) {
            Alert.alert('Error', 'Failed to generate or share PDF');
            console.error(error);
        }
    };

    const handleDownload = async () => {
        try {
            const html = generateHTML();
            await Print.printAsync({ html });
        } catch (error) {
            Alert.alert('Error', 'Failed to print PDF');
            console.error(error);
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-gray-50 dark:bg-gray-900">
            <Stack.Screen options={{ headerShown: false }} />

            {/* Header */}
            <View className="px-4 py-2 flex-row items-center justify-between bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
                <TouchableOpacity onPress={() => router.back()} className="p-2">
                    <IconSymbol name="chevron.left" size={24} color="#4B5563" />
                </TouchableOpacity>
                <Text className="font-bold text-lg text-gray-900 dark:text-white">
                    {isEditing ? 'Edit Invoice' : 'Invoice Details'}
                </Text>
                <TouchableOpacity
                    className="p-2"
                    onPress={() => setIsEditing(!isEditing)}
                >
                    <Text className="text-indigo-600 font-bold">
                        {isEditing ? 'Done' : 'Edit'}
                    </Text>
                </TouchableOpacity>
            </View>

            <ScrollView className="flex-1 p-4">
                {/* Invoice Card */}
                <View className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden mb-6">
                    {/* Status Bar */}
                    <View className="bg-orange-100 px-4 py-2 flex-row justify-between items-center">
                        <Text className="text-orange-700 font-bold text-xs tracking-wider">STATUS</Text>
                        <Text className="text-orange-700 font-bold text-xs">PENDING PAYMENT</Text>
                    </View>

                    <View className="p-6">
                        {/* Header Section */}
                        <View className="flex-row justify-between mb-8">
                            <View>
                                <Text className="text-gray-500 text-xs uppercase tracking-wider mb-1">From</Text>
                                {isEditing ? (
                                    <View>
                                        <TextInput
                                            value={invoiceData.from as string}
                                            onChangeText={(text) => setInvoiceData({ ...invoiceData, from: text })}
                                            className="text-xl font-bold text-gray-900 dark:text-white border-b border-indigo-500 pb-1 min-w-[150px]"
                                        />
                                        <TextInput
                                            value={invoiceData.fromSubtitle}
                                            onChangeText={(text) => setInvoiceData({ ...invoiceData, fromSubtitle: text })}
                                            className="text-gray-500 text-sm border-b border-indigo-500 pb-1 mt-1"
                                        />
                                    </View>
                                ) : (
                                    <View>
                                        <Text className="text-xl font-bold text-gray-900 dark:text-white">{invoiceData.from}</Text>
                                        <Text className="text-gray-500 text-sm">{invoiceData.fromSubtitle}</Text>
                                    </View>
                                )}
                            </View>
                            <View className="items-end">
                                <Text className="text-gray-500 text-xs uppercase tracking-wider mb-1">Invoice</Text>
                                {isEditing ? (
                                    <View className="items-end gap-1">
                                        <TextInput
                                            value={invoiceData.id as string}
                                            onChangeText={(text) => setInvoiceData({ ...invoiceData, id: text })}
                                            className="text-lg font-bold text-gray-900 dark:text-white border-b border-indigo-500 pb-1 text-right min-w-[100px]"
                                        />
                                        <View className="flex-row items-center justify-end gap-2">
                                            <Text className="text-gray-400 text-xs">Date:</Text>
                                            <TextInput
                                                value={invoiceData.date as string}
                                                onChangeText={(text) => setInvoiceData({ ...invoiceData, date: text })}
                                                className="text-gray-500 text-sm border-b border-indigo-500 pb-1 text-right min-w-[80px]"
                                            />
                                        </View>
                                        <View className="flex-row items-center justify-end gap-2">
                                            <Text className="text-gray-400 text-xs">Due:</Text>
                                            <TextInput
                                                value={invoiceData.due}
                                                onChangeText={(text) => setInvoiceData({ ...invoiceData, due: text })}
                                                className="text-gray-500 text-sm border-b border-indigo-500 pb-1 text-right min-w-[80px]"
                                            />
                                        </View>
                                    </View>
                                ) : (
                                    <>
                                        <Text className="text-lg font-bold text-gray-900 dark:text-white">#{invoiceData.id}</Text>
                                        <Text className="text-gray-500 text-sm">{invoiceData.date}</Text>
                                        <Text className="text-gray-500 text-sm">Due: {invoiceData.due}</Text>
                                    </>
                                )}
                            </View>
                        </View>

                        {/* Bill To */}
                        <View className="mb-8 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                            <Text className="text-gray-500 text-xs uppercase tracking-wider mb-2">Bill To</Text>
                            {isEditing ? (
                                <View>
                                    <TextInput
                                        value={invoiceData.to as string}
                                        onChangeText={(text) => setInvoiceData({ ...invoiceData, to: text })}
                                        className="text-lg font-semibold text-gray-900 dark:text-white border-b border-indigo-500 pb-1"
                                    />
                                    <View className="flex-row items-center mt-1 gap-2">
                                        <Text className="text-gray-500 text-sm">Client ID:</Text>
                                        <TextInput
                                            value={invoiceData.clientId}
                                            onChangeText={(text) => setInvoiceData({ ...invoiceData, clientId: text })}
                                            className="text-gray-500 text-sm border-b border-indigo-500 pb-1 flex-1"
                                        />
                                    </View>
                                </View>
                            ) : (
                                <View>
                                    <Text className="text-lg font-semibold text-gray-900 dark:text-white">{invoiceData.to}</Text>
                                    <Text className="text-gray-500 text-sm mt-1">Client ID: {invoiceData.clientId}</Text>
                                </View>
                            )}
                        </View>

                        {/* Line Items */}
                        <View className="mb-6">
                            <Text className="text-gray-500 text-xs uppercase tracking-wider mb-4">Services</Text>
                            {invoiceData.items.map((item, index) => (
                                <View key={index} className="mb-4 pb-4 border-b border-gray-100 dark:border-gray-700">
                                    {isEditing ? (
                                        <View className="gap-2">
                                            <TextInput
                                                value={item.desc}
                                                onChangeText={(text) => updateItem(index, 'desc', text)}
                                                className="font-medium text-gray-900 dark:text-white border border-gray-200 dark:border-gray-600 rounded-lg p-2"
                                                placeholder="Description"
                                            />
                                            <View className="flex-row gap-2">
                                                <View className="flex-1">
                                                    <Text className="text-xs text-gray-500 mb-1">Qty</Text>
                                                    <TextInput
                                                        value={item.qty.toString()}
                                                        onChangeText={(text) => updateItem(index, 'qty', parseInt(text) || 0)}
                                                        keyboardType="numeric"
                                                        className="font-medium text-gray-900 dark:text-white border border-gray-200 dark:border-gray-600 rounded-lg p-2"
                                                    />
                                                </View>
                                                <View className="flex-1">
                                                    <Text className="text-xs text-gray-500 mb-1">Price</Text>
                                                    <TextInput
                                                        value={item.price.toString()}
                                                        onChangeText={(text) => updateItem(index, 'price', parseFloat(text) || 0)}
                                                        keyboardType="numeric"
                                                        className="font-medium text-gray-900 dark:text-white border border-gray-200 dark:border-gray-600 rounded-lg p-2"
                                                    />
                                                </View>
                                            </View>
                                        </View>
                                    ) : (
                                        <View className="flex-row justify-between items-center">
                                            <View className="flex-1 mr-4">
                                                <Text className="text-gray-900 dark:text-white font-medium">{item.desc}</Text>
                                                <Text className="text-gray-500 text-xs">Qty: {item.qty}</Text>
                                            </View>
                                            <Text className="text-gray-900 dark:text-white font-bold">${item.price.toFixed(2)}</Text>
                                        </View>
                                    )}
                                </View>
                            ))}
                        </View>

                        {/* Total */}
                        <View className="pt-4 border-t border-gray-100 dark:border-gray-700">
                            {isEditing && (
                                <View className="flex-row justify-between items-center mb-4 bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg">
                                    <View className="flex-row items-center gap-2">
                                        <TouchableOpacity
                                            onPress={() => setInvoiceData({ ...invoiceData, enableTax: !invoiceData.enableTax })}
                                            className={`w-6 h-6 rounded border ${invoiceData.enableTax ? 'bg-indigo-600 border-indigo-600' : 'border-gray-400 bg-white'} items-center justify-center`}
                                        >
                                            {invoiceData.enableTax && <IconSymbol name="checkmark" size={16} color="white" />}
                                        </TouchableOpacity>
                                        <Text className="text-gray-700 dark:text-gray-300 font-medium">Apply Tax</Text>
                                    </View>
                                    {invoiceData.enableTax && (
                                        <View className="flex-row items-center gap-2">
                                            <TextInput
                                                value={invoiceData.taxRate.toString()}
                                                onChangeText={(text) => setInvoiceData({ ...invoiceData, taxRate: parseFloat(text) || 0 })}
                                                keyboardType="numeric"
                                                className="w-12 text-right border-b border-indigo-500 font-bold text-gray-900 dark:text-white"
                                            />
                                            <Text className="text-gray-500">%</Text>
                                        </View>
                                    )}
                                </View>
                            )}

                            {invoiceData.enableTax && (
                                <View className="mb-2">
                                    <View className="flex-row justify-between items-center mb-1">
                                        <Text className="text-gray-500">Subtotal</Text>
                                        <Text className="text-gray-900 dark:text-white font-medium">${subtotal.toFixed(2)}</Text>
                                    </View>
                                    <View className="flex-row justify-between items-center">
                                        <Text className="text-gray-500">Tax ({invoiceData.taxRate}%)</Text>
                                        <Text className="text-gray-900 dark:text-white font-medium">${taxAmount.toFixed(2)}</Text>
                                    </View>
                                </View>
                            )}

                            <View className="flex-row justify-between items-center mt-2">
                                <Text className="text-gray-500 text-lg">Total Amount</Text>
                                <Text className="text-3xl font-bold text-indigo-600">${grandTotal.toFixed(2)}</Text>
                            </View>
                        </View>
                    </View>
                </View>
            </ScrollView>

            {/* Action Buttons */}
            {!isEditing && (
                <View className="p-4 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
                    <TouchableOpacity onPress={handleShare} className="bg-indigo-600 w-full py-4 rounded-xl items-center shadow-lg shadow-indigo-200 mb-3">
                        <Text className="text-white font-bold text-lg">Share Invoice</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={handleDownload} className="bg-gray-100 dark:bg-gray-800 w-full py-4 rounded-xl items-center">
                        <Text className="text-gray-900 dark:text-white font-bold text-lg">Print / Save PDF</Text>
                    </TouchableOpacity>
                </View>
            )}
        </SafeAreaView>
    );
}
