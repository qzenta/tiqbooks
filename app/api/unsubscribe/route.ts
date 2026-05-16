import { NextRequest, NextResponse } from 'next/server'
import { unsubscribeFromNewsletter } from '@/app/actions/newsletters'

export async function GET(request: NextRequest) {
  const email = request.nextUrl.searchParams.get('email')

  if (!email) {
    return NextResponse.json({ error: 'Email parameter required' }, { status: 400 })
  }

  try {
    const result = await unsubscribeFromNewsletter(email)

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 400 })
    }

    // Return a simple HTML page confirming unsubscribe
    return new NextResponse(
      `
        <!DOCTYPE html>
        <html>
          <head>
            <title>Unsubscribed</title>
            <style>
              body { font-family: Arial, sans-serif; text-align: center; padding: 50px; background: #f5f5f5; }
              .container { background: white; padding: 40px; border-radius: 8px; max-width: 500px; margin: 0 auto; }
              h1 { color: #0f766e; }
              p { color: #666; line-height: 1.6; }
            </style>
          </head>
          <body>
            <div class="container">
              <h1>✓ Unsubscribed</h1>
              <p>You have been successfully unsubscribed from the Tiqbooks newsletter.</p>
              <p>We're sorry to see you go! If you change your mind, you can always subscribe again on our <a href="https://tiqbooks.com" style="color: #0f766e;">website</a>.</p>
            </div>
          </body>
        </html>
      `,
      {
        headers: { 'Content-Type': 'text/html' },
      }
    )
  } catch (error) {
    console.error('Unsubscribe error:', error)
    return new NextResponse(
      `
        <!DOCTYPE html>
        <html>
          <head>
            <title>Error</title>
            <style>
              body { font-family: Arial, sans-serif; text-align: center; padding: 50px; background: #f5f5f5; }
              .container { background: white; padding: 40px; border-radius: 8px; max-width: 500px; margin: 0 auto; }
              h1 { color: #d32f2f; }
            </style>
          </head>
          <body>
            <div class="container">
              <h1>Error</h1>
              <p>Something went wrong. Please try again or contact us at info@tiqbooks.com</p>
            </div>
          </body>
        </html>
      `,
      {
        status: 500,
        headers: { 'Content-Type': 'text/html' },
      }
    )
  }
}
