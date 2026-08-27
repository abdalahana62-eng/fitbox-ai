import { NextRequest, NextResponse } from 'next/server';
import { generateProgram } from '@/lib/workouts';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { goal, level, equipment, duration, language } = body;

    const program = generateProgram(goal, level, equipment, duration || 12);

    // Add translations if needed
    if (language === 'ar') {
      // Program already has Arabic fields from generateProgram
    }

    return NextResponse.json(program);
  } catch (error) {
    console.error('Workout generation error:', error);
    return NextResponse.json({ error: 'Generation failed' }, { status: 500 });
  }
}