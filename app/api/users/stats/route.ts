import { NextRequest, NextResponse } from 'next/server';
import { getUsersDatabase } from '@/lib/mockDb';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const groupBy = searchParams.get('groupBy') || 'department';

    const users = getUsersDatabase();

    // Group users by specified field
    const grouped: Record<string, number> = {};

    users.forEach((user) => {
      const key = user[groupBy as keyof typeof user] as string;
      if (key) {
        grouped[key] = (grouped[key] || 0) + 1;
      }
    });

    // Calculate percentages
    const total = users.length;
    const stats = Object.entries(grouped).map(([label, count]) => ({
      label,
      count,
      percentage: ((count / total) * 100).toFixed(2),
    }));

    // Sort by count descending
    stats.sort((a, b) => b.count - a.count);

    return NextResponse.json({
      groupBy,
      total,
      stats,
    });
  } catch (error) {
    console.error('Stats API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch stats' },
      { status: 500 }
    );
  }
}
