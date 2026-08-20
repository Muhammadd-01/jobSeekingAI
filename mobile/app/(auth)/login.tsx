import { useState } from 'react';
import { View, Text, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link, router } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, type LoginFormData } from '@/schemas/auth.schema';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { authService } from '@/services/auth.service';

export default function Login() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { control, handleSubmit, formState: { errors } } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (data: LoginFormData) => {
    setLoading(true);
    setError('');
    try {
      const result = await authService.signIn(data);
      if (result.error) {
        setError(result.error.message);
      } else {
        router.replace('/(app)/(tabs)/dashboard');
      }
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : 'An error occurred during login';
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
          <View className="mb-10 items-center">
            <Text className="text-3xl font-bold text-indigo-500 mb-2">JobSeeking AI</Text>
            <Text className="text-xl font-semibold text-zinc-100">Welcome back</Text>
            <Text className="text-zinc-400 mt-2 text-center">Sign in to continue your job search journey</Text>
          </View>

          {error ? (
            <View className="bg-red-500/20 p-3 rounded-lg mb-6 border border-red-500/50">
              <Text className="text-red-400 text-sm">{error}</Text>
            </View>
          ) : null}

          <View className="gap-4">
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
                  placeholder="Enter your password"
                  secureTextEntry
                  icon={<Text>🔒</Text>}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  value={value}
                  error={errors.password?.message}
                />
              )}
            />
          </View>

          <View className="flex-row justify-end mt-2 mb-8">
            <Link href="/(auth)/forgot-password" asChild>
              <TouchableOpacity>
                <Text className="text-indigo-400 font-medium text-sm">Forgot Password?</Text>
              </TouchableOpacity>
            </Link>
          </View>

          <Button 
            onPress={handleSubmit(onSubmit)} 
            loading={loading}
            fullWidth
            className="mb-8"
          >
            Sign In
          </Button>

          <View className="flex-row justify-center mt-auto">
            <Text className="text-zinc-400">Don't have an account? </Text>
            <Link href="/(auth)/register" asChild>
              <TouchableOpacity>
                <Text className="text-indigo-400 font-medium">Sign Up</Text>
              </TouchableOpacity>
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
