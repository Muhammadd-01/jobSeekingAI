import { useState } from 'react';
import { View, Text, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link, router } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { registerSchema, type RegisterFormData } from '@/schemas/auth.schema';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { authService } from '@/services/auth.service';

export default function Register() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const { control, handleSubmit, formState: { errors } } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: { fullName: '', email: '', password: '', confirmPassword: '' },
  });

  const onSubmit = async (data: RegisterFormData) => {
    setLoading(true);
    setError('');
    setSuccessMsg('');
    try {
      const result = await authService.signUp(data);
      if (result.error) {
        setError(result.error.message);
      } else {
        setSuccessMsg('Account created! Please check your email to verify your account.');
        setTimeout(() => router.replace('/(auth)/login'), 3000);
      }
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : 'An error occurred during registration';
      setError(message);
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
          <View className="mb-8 items-center">
            <Text className="text-3xl font-bold text-zinc-100">Create Account</Text>
            <Text className="text-zinc-400 mt-2 text-center">Join JobSeeking AI to supercharge your career</Text>
          </View>

          {error ? (
            <View className="bg-red-500/20 p-3 rounded-lg mb-6 border border-red-500/50">
              <Text className="text-red-400 text-sm">{error}</Text>
            </View>
          ) : null}

          {successMsg ? (
            <View className="bg-green-500/20 p-3 rounded-lg mb-6 border border-green-500/50">
              <Text className="text-green-400 text-sm">{successMsg}</Text>
            </View>
          ) : null}

          <View className="gap-4 mb-8">
            <Controller
              control={control}
              name="fullName"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Full Name"
                  placeholder="Enter your full name"
                  icon={<Text>👤</Text>}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  value={value}
                  error={errors.fullName?.message}
                />
              )}
            />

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

            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Password"
                  placeholder="Create a strong password"
                  secureTextEntry
                  icon={<Text>🔒</Text>}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  value={value}
                  error={errors.password?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="confirmPassword"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Confirm Password"
                  placeholder="Repeat your password"
                  secureTextEntry
                  icon={<Text>🔒</Text>}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  value={value}
                  error={errors.confirmPassword?.message}
                />
              )}
            />
          </View>

          <Button 
            onPress={handleSubmit(onSubmit)} 
            loading={loading}
            fullWidth
            className="mb-8"
          >
            Create Account
          </Button>

          <View className="flex-row justify-center mt-auto">
            <Text className="text-zinc-400">Already have an account? </Text>
            <Link href="/(auth)/login" asChild>
              <TouchableOpacity>
                <Text className="text-indigo-400 font-medium">Sign In</Text>
              </TouchableOpacity>
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
