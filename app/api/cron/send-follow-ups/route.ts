import { NextRequest, NextResponse } from 'next/server'
import { sendQuoteFollowups } from '@/app/actions/follow-ups'

export async function GET(request: NextRequest) {
  // Verify cron secret (optional but recommended)
  const secret = request.headers.get('x-cron-secret')
  if (secret !== process.env.CRON_SECRET) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const result = await sendQuoteFollowups()
    return NextResponse.json(result, { status: 200 })
  } catch (error) {
    console.error('Cron job error:', error)
    return NextResponse.json(
      { error: 'Failed to send follow-ups' },
      { status: 500 }
    )
  }
}
