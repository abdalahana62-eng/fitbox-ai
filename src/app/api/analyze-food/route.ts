import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const image = formData.get('image') as File;
    const language = formData.get('language') as string || 'en';

    if (!image) {
      return NextResponse.json({ error: 'No image provided' }, { status: 400 });
    }

    // Convert image to base64
    const bytes = await image.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const base64 = buffer.toString('base64');
    const mimeType = image.type || 'image/jpeg';

    const prompt = language === 'ar' 
      ? `حلل صورة الطعام هذه. حدد كل صنف طعام، قدر الحجم بالجرام، واحسب إجمالي السعرات، البروتين، الكربوهيدرات، الدهون. أعد النتيجة بصيغة JSON بالإنجليزية والعربية: {"items":[{"name":"اسم بالإنجليزي","nameAr":"اسم بالعربي","portion":"الحجم","calories":عدد,"protein":جرام,"carbs":جرام,"fat":جرام}],"totalCalories":إجمالي,"totalProtein":إجمالي,"totalCarbs":إجمالي,"totalFat":إجمالي}`
      : `Analyze this food image. Identify each food item, estimate portion in grams, and calculate total calories, protein, carbs, fat. Return as JSON in English and Arabic: {"items":[{"name":"English name","nameAr":"Arabic name","portion":"portion size","calories":num,"protein":g,"carbs":g,"fat":g}],"totalCalories":total,"totalProtein":total,"totalCarbs":total,"totalFat":total}`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'user',
          content: [
            { type: 'text', text: prompt },
            {
              type: 'image_url',
              image_url: {
                url: `data:${mimeType};base64,${base64}`,
                detail: 'high',
              },
            },
          ],
        },
      ],
      max_tokens: 1000,
      temperature: 0.3,
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      return NextResponse.json({ error: 'No analysis returned' }, { status: 500 });
    }

    // Parse JSON from response
    let analysis;
    try {
      // Extract JSON from markdown if present
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      const jsonStr = jsonMatch ? jsonMatch[0] : content;
      analysis = JSON.parse(jsonStr);
    } catch (e) {
      console.error('Failed to parse AI response:', content);
      return NextResponse.json({ error: 'Failed to parse analysis' }, { status: 500 });
    }

    return NextResponse.json(analysis);
  } catch (error) {
    console.error('Food analysis error:', error);
    return NextResponse.json({ error: 'Analysis failed' }, { status: 500 });
  }
}

export const config = {
  api: {
    bodyParser: false,
  },
};