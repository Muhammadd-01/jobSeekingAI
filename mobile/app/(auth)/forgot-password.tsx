import { useState } from 'react';
import { View, Text, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { forgotPasswordSchema, type ForgotPasswordFormData } from '@/schemas/auth.schema';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { authService } from '@/services/auth.service';

export default function ForgotPassword() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const { control, handleSubmit, formState: { errors } } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  });

  const onSubmit = async (data: ForgotPasswordFormData) => {
    setLoading(true);
    setError('');
    try {
      const result = await authService.resetPassword(data.email);
      if (result.error) {
        setError(result.error.message);
      } else {
        setSuccess(true);
      }
    } catch (e: any) {
      setError(e.message || 'Failed to send reset link');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-zinc-950">
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 24, justifyContent: 'center' }}>
          <View className="mb-10 items-center">
            <Text className="text-3xl font-bold text-zinc-100">Reset Password</Text>
            <Text className="text-zinc-400 mt-2 text-center">
              Enter your email address and we'll send you a link to reset your password
            </Text>
          </View>

          {error ? (
            <View className="bg-red-500/20 p-3 rounded-lg mb-6 border border-red-500/50">
              <Text className="text-red-400 text-sm">{error}</Text>
            </View>
          ) : null}

          {success ? (
            <View className="bg-green-500/20 p-5 rounded-lg mb-8 border border-green-500/50 items-center">
              <Text className="text-4xl mb-2">✅</Text>
              <Text className="text-green-400 font-semibold text-center mb-1">Check your email</Text>
              <Text className="text-green-300 text-center text-sm">
                We've sent password reset instructions to your email address.
              </Text>
            </View>
          ) : (
            <>
              <View className="mb-8">
                <Controller
                  control={control}
                  name="email"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <Input
                      label="Email"
                      placeholder="Enter your email"
                      keyboardType="email-address"
                      autoCapitalize="none"
                      icon={<Text>✉️</Text>}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      value={value}
                      error={errors.email?.message}
                    />
                  )}
                />
              </View>

              <Button 
                title="Send Reset Link" 
                onPress={handleSubmit(onSubmit)} 
                loading={loading}
                className="mb-8"
              />
            </>
          )}

          <View className="flex-row justify-center mt-auto">
            <Link href="/(auth)/login" asChild>
              <TouchableOpacity className="flex-row items-center">
                <Text className="text-zinc-400 mr-2">←</Text>
                <Text className="text-indigo-400 font-medium">Back to Sign In</Text>
              </TouchableOpacity>
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
