import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const slug = searchParams.get('slug') || 'elianser-esra';

    // Check if Supabase is configured
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || 
                        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseKey) {
      // Return empty wishes if Supabase not configured (use localStorage only)
      return NextResponse.json({
        success: true,
        wishes: [],
        count: 0,
        message: 'Using localStorage mode'
      });
    }

    const supabase = createClient(supabaseUrl, supabaseKey);

    // Fetch wishes from Supabase, only those with messages
    const { data, error } = await supabase
      .from('rsvp')
      .select('*')
      .eq('invitation_slug', slug)
      .not('message', 'is', null)
      .neq('message', '')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Supabase error:', error);
      // Return empty instead of error (fallback to localStorage)
      return NextResponse.json({
        success: true,
        wishes: [],
        count: 0
      });
    }

    // Transform data to match Wish type
    const wishes = data.map((item: any) => ({
      id: item.id,
      name: item.name,
      message: item.message,
      attendance: item.attendance,
      createdAt: item.created_at,
    }));

    return NextResponse.json({
      success: true,
      wishes,
      count: wishes.length
    });

  } catch (error) {
    console.error('API error:', error);
    // Return empty instead of error (fallback to localStorage)
    return NextResponse.json({
      success: true,
      wishes: [],
      count: 0
    });
  }
}
