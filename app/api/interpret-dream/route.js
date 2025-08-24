//dreamo/router to under requests

import { NextResponse } from 'next/server';

const dreamLogic= ()=>{
    if(dream===true) {
        return dreamLogic()
    }else(
       dreamLogic()
    
    )
}

//Dream Logic Basic of Deepseek

const dreamPic =() => {
    
}

export async function POST(request) {
  try {
    const { message } = await request.json();

    if (!message) {
      return NextResponse.json(
        { error: 'Dream description is required' },
        { status: 400 }
      );
    }

    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'OpenRouter API key not configured' },
        { status: 500 }
      );
    }

    // Create the dream interpretation prompt
    const dreamPrompt = `You are a dream interpreter AI. You analyze dream narratives with empathy, attention to symbols, emotions, and personal context. Offer possible meanings—not as definitive facts—but to help the user explore their thoughts and feelings.

Please interpret this dream: "${message}"

Provide insights about:
- Symbolic meanings of key elements
- Emotional themes and what they might represent
- Possible connections to the dreamer's waking life
- Questions for further reflection

Remember to be empathetic and present interpretations as possibilities rather than certainties.`;

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'HTTP-Referer': process.env.SITE_URL || 'http://localhost:3000',
        'X-Title': process.env.SITE_NAME || 'Dreamo AI',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'deepseek/deepseek-r1:free',
        messages: [
          {
            role: 'user',
            content: dreamPrompt
          }
        ],
        max_tokens: 1000,
        temperature: 0.7,
      })
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error('OpenRouter API error:', errorData);
      return NextResponse.json(
        { error: 'Failed to interpret dream. Please try again.' },
        { status: 500 }
      );
    }

    const data = await response.json();
    
    if (!data.choices || !data.choices[0] || !data.choices[0].message) {
      return NextResponse.json(
        { error: 'Invalid response from AI service' },
        { status: 500 }
      );
    }

    const interpretation = data.choices[0].message.content;

    return NextResponse.json({
      success: true,
      interpretation: interpretation
    });

  } catch (error) {
    console.error('Dream interpretation error:', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred. Please try again.' },
      { status: 500 }
    );
  }
}