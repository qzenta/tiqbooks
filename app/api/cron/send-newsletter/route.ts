import { NextRequest, NextResponse } from 'next/server'
import { sendWeeklyNewsletter } from '@/app/actions/newsletters'

export async function GET(request: NextRequest) {
  // Verify cron secret
  const secret = request.headers.get('x-cron-secret')
  if (secret !== process.env.CRON_SECRET) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const result = await sendWeeklyNewsletter()
    return NextResponse.json(result, { status: 200 })
  } catch (error) {
    console.error('Newsletter cron job error:', error)
    return NextResponse.json(
      { error: 'Failed to send newsletter' },
      { status: 500 }
    )
  }
}
