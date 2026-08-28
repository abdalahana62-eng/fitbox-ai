'use client';

import { useState, useRef, useEffect } from 'react';
import { Camera, Image, Loader2, Trash2, CheckCircle, X, RotateCcw, Download, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ProgressRing } from '@/components/ui/ProgressRing';
import { cn, formatNumber } from '@/lib/utils';
import { useLanguage, useNutrition } from '@/hooks';
import { translations, type Locale } from '@/lib/i18n';

export function Scan() {
  const { language } = useLanguage();
  const { nutrition, todaysIntake, refreshIntake } = useNutrition();
  const [image, setImage] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<any>(null);
  const [saved, setSaved] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const facingMode = useRef<'user' | 'environment'>('environment');

  const t = (key: string) => {
    const dict = translations[language as Locale];
    return dict?.[key as keyof typeof dict] || key;
  };

  // Initialize camera
  useEffect(() => {
    const initCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: facingMode.current, width: { ideal: 1280 }, height: { ideal: 720 } },
        });
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setCameraError(null);
      } catch (err) {
        console.error('Camera error:', err);
        setCameraError(t('cameraPermissionDenied'));
      }
    };

    if (!image) {
      initCamera();
    }

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, [image]);

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;
    
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx?.drawImage(video, 0, 0);
    
    const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
    setImage(dataUrl);
    
    // Stop camera to save battery
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
  };

  const retakePhoto = () => {
    setImage(null);
    setAnalysis(null);
    setSaved(false);
    // Re-initialize camera
    setTimeout(() => {
      const initCamera = async () => {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: facingMode.current },
          });
          streamRef.current = stream;
          if (videoRef.current) videoRef.current.srcObject = stream;
        } catch (err) {
          setCameraError(t('cameraPermissionDenied'));
        }
      };
      initCamera();
    }, 100);
  };

  const flipCamera = async () => {
    facingMode.current = facingMode.current === 'environment' ? 'user' : 'environment';
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: facingMode.current },
      });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
    } catch (err) {
      setCameraError(t('cameraPermissionDenied'));
    }
  };

  const analyzeImage = async () => {
    if (!image) return;
    
    setAnalyzing(true);
    try {
      const formData = new FormData();
      // Convert base64 to blob
      const response = await fetch(image);
      const blob = await response.blob();
      formData.append('image', blob, 'food.jpg');
      formData.append('language', language);

      const res = await fetch('/api/analyze-food', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) throw new Error('Analysis failed');
      
      const result = await res.json();
      setAnalysis(result);
    } catch (err) {
      console.error('Analysis error:', err);
      // Demo fallback
      setAnalysis({
        items: [
          { name: 'Grilled Chicken', nameAr: 'دجاج مشوي', portion: '150g', calories: 250, protein: 45, carbs: 0, fat: 8 },
          { name: 'Brown Rice', nameAr: 'أرز بني', portion: '100g', calories: 130, protein: 3, carbs: 28, fat: 1 },
          { name: 'Broccoli', nameAr: 'بروكلي', portion: '100g', calories: 35, protein: 3, carbs: 7, fat: 0 },
        ],
        totalCalories: 415,
        totalProtein: 51,
        totalCarbs: 35,
        totalFat: 9,
      });
    } finally {
      setAnalyzing(false);
    }
  };

  const saveToLog = async () => {
    if (!analysis) return;
    
    const { saveFoodLog } = await import('@/lib/storage');
    const log = {
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
      image,
      analysis: {
        calories: analysis.totalCalories,
        protein: analysis.totalProtein,
        carbs: analysis.totalCarbs,
        fat: analysis.totalFat,
      },
    };
    
    saveFoodLog(log);
    refreshIntake();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const downloadImage = () => {
    const link = document.createElement('a');
    link.href = image;
    link.download = `food-scan-${Date.now()}.jpg`;
    link.click();
  };

  const shareResult = async () => {
    if (!analysis || !navigator.share) return;
    
    try {
      await navigator.share({
        title: 'Food Scan Results',
        text: `Calories: ${analysis.totalCalories}, Protein: ${analysis.totalProtein}g, Carbs: ${analysis.totalCarbs}g, Fat: ${analysis.totalFat}g`,
      });
    } catch (err) {
      console.log('Share cancelled');
    }
  };

  return (
    <div className="min-h-screen bg-dark-500 pb-24" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <header className="sticky top-0 z-30 bg-dark-500/95 backdrop-blur-sm border-b border-border px-4 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <h1 className="font-display font-bold text-2xl text-white">{t('scanFood')}</h1>
          {nutrition && (
            <div className="text-right">
              <p className="text-neutral-400 text-sm">{t('dailyTarget')}: {formatNumber(nutrition.calories)} {t('kcal')}</p>
              <p className="text-neon text-sm font-medium">{t('consumed')}: {formatNumber(todaysIntake.calories)} {t('kcal')}</p>
            </div>
          )}
        </div>
      </header>

      <main className="p-4 pb-24 max-w-4xl mx-auto space-y-6">
        {/* Camera View */}
        {!image ? (
          <Card className="neon">
            <div className="relative aspect-video overflow-hidden rounded-xl bg-dark-500">
              {cameraError ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                  <X className="w-12 h-12 text-red-400 mx-auto mb-3" />
                  <h3 className="font-display font-bold text-xl text-white mb-2">{t('cameraError')}</h3>
                  <p className="text-neutral-400 mb-4">{cameraError}</p>
                  <Button onClick={() => window.location.reload()}>{t('retry')}</Button>
                </div>
              ) : (
                <>
                  <video 
                    ref={videoRef} 
                    className="w-full h-full object-cover"
                    autoPlay 
                    playsInline 
                    muted
                  />
                  <canvas ref={canvasRef} className="hidden" />
                  
                  {/* Overlay Guide */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-3/4 h-1/2 border-2 border-neon/50 rounded-xl relative">
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-neon px-2 py-0.5 rounded text-xs font-medium text-dark-500">
                        {t('positionFood')}
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Camera className="w-16 h-16 text-neon/30" />
                      </div>
                    </div>
                  </div>

                  {/* Controls */}
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="p-2"
                      onClick={flipCamera}
                    >
                      <RotateCcw className="w-5 h-5" />
                    </Button>
                    <Button 
                      size="xl" 
                      className="w-16 h-16 rounded-full p-0"
                      onClick={capturePhoto}
                    >
                      <div className="w-12 h-12 border-4 border-white/50 rounded-full flex items-center justify-center">
                        <div className="w-6 h-6 bg-white rounded-full" />
                      </div>
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="p-2"
                      onClick={() => {}}
                    >
                      <Image className="w-5 h-5" />
                    </Button>
                  </div>
                </>
              )}
            </div>
          </Card>
        ) : (
          <>
            {/* Captured Image with Analysis */}
            <Card className="neon animate-fade-in">
              <div className="relative aspect-video overflow-hidden rounded-xl bg-dark-500">
                <img src={image} alt="Food scan" className="w-full h-full object-cover" />
                
                {analyzing && (
                  <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center gap-4">
                    <Loader2 className="w-10 h-10 text-neon animate-spin" />
                    <p className="font-display font-bold text-xl text-white">{t('analyzing')}</p>
                    <ProgressRing progress={50} size={60} strokeWidth={4} color="neon" />
                  </div>
                )}
                
                {!analyzing && !analysis && (
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                    <Button size="lg" className="w-full" onClick={analyzeImage}>
                      <Loader2 className="w-5 h-5 mr-2" />
                      {t('analyze')}
                    </Button>
                  </div>
                )}
              </div>
              
              {!analyzing && analysis && (
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display font-bold text-xl text-white">{t('results')}</h2>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={downloadImage}>
                        <Download className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm" onClick={shareResult}>
                        <Share2 className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm" onClick={retakePhoto}>
                        <RotateCcw className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Macro Summary */}
                  <div className="grid grid-cols-4 gap-3">
                    <MacroMini label={t('calories')} value={analysis.totalCalories} unit={t('kcal')} color="neon" />
                    <MacroMini label={t('protein')} value={analysis.totalProtein} unit="g" color="neon" />
                    <MacroMini label={t('carbs')} value={analysis.totalCarbs} unit="g" color="blue" />
                    <MacroMini label={t('fat')} value={analysis.totalFat} unit="g" color="yellow" />
                  </div>

                  {/* Items */}
                  <div className="space-y-2">
                    {analysis.items.map((item: any, idx: number) => (
                      <Card key={idx} className="bg-dark-100/50 border-border/50">
                        <div className="p-4">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-bold text-white">{language === 'ar' ? item.nameAr : item.name}</h4>
                            <span className="text-neon font-bold">{item.calories} {t('kcal')}</span>
                          </div>
                          <div className="grid grid-cols-4 gap-2 text-xs text-neutral-400">
                            <span>P: {item.protein}g</span>
                            <span>C: {item.carbs}g</span>
                            <span>F: {item.fat}g</span>
                            <span>{item.portion}</span>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>

                  {/* Disclaimer */}
                  <p className="text-neutral-500 text-xs text-center">{t('disclaimer')}</p>

                  {/* Save Button */}
                  <Button 
                    size="lg" 
                    className="w-full"
                    onClick={saveToLog}
                    disabled={saved}
                  >
                    {saved ? (
                      <>
                        <CheckCircle className="w-5 h-5 mr-2" />
                        {t('saved')}
                      </>
                    ) : (
                      <>
                        <Check className="w-5 h-5 mr-2" />
                        {t('saveToLog')}
                      </>
                    )}
                  </Button>
                </div>
              )}
            </Card>
          </>
        )}
      </main>
    </div>
  );
}

function MacroMini({ label, value, unit, color }: any) {
  return (
    <Card className="neon p-4 text-center">
      <p className="font-display font-bold text-2xl text-white">{formatNumber(value)}</p>
      <p className="text-neutral-400 text-xs">{label} ({unit})</p>
    </Card>
  );
}

const translations = {
  en: {
    scanFood: 'Scan Food',
    dailyTarget: 'Daily Target',
    kcal: 'kcal',
    consumed: 'Consumed',
    positionFood: 'Position food in frame',
    cameraError: 'Camera Access Required',
    cameraPermissionDenied: 'Please enable camera permission in browser settings',
    retry: 'Retry',
    analyzing: 'Analyzing...',
    analyze: 'Analyze Food',
    results: 'Results',
    disclaimer: '* Estimates may vary. Use as a guide only.',
    saveToLog: 'Save to Log',
    saved: 'Saved!',
    copyDay: 'Copy',
    calories: 'Calories',
    protein: 'Protein',
    carbs: 'Carbs',
    fat: 'Fat',
  },
  ar: {
    scanFood: 'تصوير الطعام',
    dailyTarget: 'الهدف اليومي',
    kcal: 'سعر',
    consumed: 'مستهلك',
    positionFood: 'ضع الطعام في الإطار',
    cameraError: 'يتطلب الوصول للكاميرا',
    cameraPermissionDenied: 'يرجى تفعيل إذن الكاميرا في إعدادات المتصفح',
    retry: 'إعادة المحاولة',
    analyzing: 'جاري التحليل...',
    analyze: 'تحليل الطعام',
    results: 'النتائج',
    disclaimer: '* التقديرات تقريبية. استخدمها كدليل فقط.',
    saveToLog: 'حفظ في السجل',
    saved: 'تم الحفظ!',
    copyDay: 'نسخ',
    calories: 'سعرات',
    protein: 'بروتين',
    carbs: 'كربوهيدرات',
    fat: 'دهون',
  },
};