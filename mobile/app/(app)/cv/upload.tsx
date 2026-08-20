import { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import * as DocumentPicker from 'expo-document-picker';
import { Button } from '@/components/ui/Button';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { useAuth } from '@/hooks/useAuth';
import { cvService } from '@/services/cv.service';

export default function CVUpload() {
  const { user } = useAuth();
  const [file, setFile] = useState<DocumentPicker.DocumentPickerAsset | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [progressStep, setProgressStep] = useState(0);
  const [error, setError] = useState('');

  const pickDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'],
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const selectedFile = result.assets[0];
        
        if (selectedFile.size && selectedFile.size > 10 * 1024 * 1024) {
          setError('File size must be less than 10MB');
          return;
        }
        
        setFile(selectedFile);
        setError('');
      }
    } catch (err) {
      setError('Error picking document');
      console.error(err);
    }
  };

  const handleUpload = async () => {
    if (!file || !user) return;
    
    setIsUploading(true);
    setError('');
    setProgressStep(1); // Uploading
    
    try {
      // Mock progress for now
      setTimeout(() => setProgressStep(2), 1000); // Extracting text
      setTimeout(() => setProgressStep(3), 2500); // Analyzing content
      setTimeout(() => setProgressStep(4), 4000); // Generating profile
      
      setTimeout(async () => {
        try {
          await cvService.uploadCV(user.id, file.uri, file.name, file.mimeType || 'application/pdf');
          setIsUploading(false);
          router.replace('/(app)/(tabs)/profile');
        } catch (e: any) {
          setError(e.message || 'Upload failed');
          setIsUploading(false);
        }
      }, 5000);
      
    } catch (e: any) {
      setError(e.message || 'An error occurred during upload');
      setIsUploading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-zinc-950">
      <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 20 }}>
        <View className="flex-row items-center mb-8 mt-2">
          <TouchableOpacity onPress={() => router.back()} className="mr-4">
            <Text className="text-zinc-400 text-lg">← Back</Text>
          </TouchableOpacity>
          <Text className="text-2xl font-bold text-zinc-100">Upload Your CV</Text>
        </View>

        <Text className="text-zinc-400 mb-6">
          Upload your resume or CV to let our AI analyze your skills and find the best job matches for you.
        </Text>

        {error ? (
          <View className="bg-red-500/20 p-3 rounded-lg mb-6 border border-red-500/50">
            <Text className="text-red-400 text-sm">{error}</Text>
          </View>
        ) : null}

        <TouchableOpacity 
          onPress={pickDocument}
          disabled={isUploading}
          className="border-2 border-dashed border-zinc-700 rounded-2xl p-10 items-center justify-center mb-8 bg-zinc-900/50"
        >
          <Text className="text-5xl mb-4">📄</Text>
          <Text className="text-zinc-100 font-semibold mb-2">Tap to select a file</Text>
          <Text className="text-zinc-500 text-sm text-center">
            Supported formats: PDF, DOCX, TXT{'\n'}Max size: 10MB
          </Text>
        </TouchableOpacity>

        {file && !isUploading && (
          <GlassCard className="mb-8 p-4 flex-row items-center">
            <View className="bg-indigo-500/20 p-3 rounded-lg mr-4">
              <Text className="text-2xl">📝</Text>
            </View>
            <View className="flex-1">
              <Text className="text-zinc-100 font-medium truncate" numberOfLines={1}>
                {file.name}
              </Text>
              <View className="flex-row items-center mt-1">
                <Text className="text-zinc-500 text-xs mr-3">
                  {(file.size ? (file.size / 1024 / 1024).toFixed(2) : '0')} MB
                </Text>
                <Badge label={file.name.split('.').pop()?.toUpperCase() || 'FILE'} />
              </View>
            </View>
            <TouchableOpacity onPress={() => setFile(null)} className="p-2">
              <Text className="text-zinc-500">✕</Text>
            </TouchableOpacity>
          </GlassCard>
        )}

        {isUploading && (
          <GlassCard className="mb-8 p-6">
            <View className="flex-row items-center justify-center mb-6">
              <ActivityIndicator size="large" color="#6366f1" />
            </View>
            
            <View className="gap-3">
              <View className="flex-row items-center">
                <Text className="text-xl mr-3">{progressStep >= 1 ? '✅' : '⏳'}</Text>
                <Text className={progressStep >= 1 ? 'text-zinc-100' : 'text-zinc-500'}>
                  Uploading file...
                </Text>
              </View>
              <View className="flex-row items-center">
                <Text className="text-xl mr-3">{progressStep >= 2 ? '✅' : '⏳'}</Text>
                <Text className={progressStep >= 2 ? 'text-zinc-100' : 'text-zinc-500'}>
                  Extracting text...
                </Text>
              </View>
              <View className="flex-row items-center">
                <Text className="text-xl mr-3">{progressStep >= 3 ? '✅' : '⏳'}</Text>
                <Text className={progressStep >= 3 ? 'text-zinc-100' : 'text-zinc-500'}>
                  Analyzing content...
                </Text>
              </View>
              <View className="flex-row items-center">
                <Text className="text-xl mr-3">{progressStep >= 4 ? '✅' : '⏳'}</Text>
                <Text className={progressStep >= 4 ? 'text-zinc-100' : 'text-zinc-500'}>
                  Generating profile...
                </Text>
              </View>
            </View>
          </GlassCard>
        )}

        <View className="mt-auto pt-4">
          <Button 
            title="Upload & Process" 
            onPress={handleUpload}
            disabled={!file || isUploading}
            loading={isUploading}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
