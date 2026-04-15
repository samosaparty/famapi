import { NextResponse } from 'next/server';
import { famepilotFetch } from '../../../../api/common/fetcher';
import { FAMEPILOT_API_PATHS } from '../../../../api/common/constants';

export async function GET() {
  try {
    const data = await famepilotFetch(FAMEPILOT_API_PATHS.ticketsResolutionData);
    return NextResponse.json(
      { success: true, data, updatedAt: new Date().toISOString() },
      { status: 200, next: { revalidate: 86400 } }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        data: null,
        updatedAt: new Date().toISOString(),
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 502, next: { revalidate: 86400 } }
    );
  }
}
