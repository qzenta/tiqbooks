import { NextRequest, NextResponse } from 'next/server'
import { removeContactFromBrevoList, BREVO_LISTS } from '@/lib/brevo-contacts'

const html = (title: string, heading: string, body: string, color: string) => `
<!DOCTYPE html>
<html>
  <head>
    <title>${title}</title>
    <style>
      body { font-family: Arial, sans-serif; text-align: center; padding: 50px; background: #f5f5f5; }
      .container { background: white; padding: 40px; border-radius: 8px; max-width: 500px; margin: 0 auto; }
      h1 { color: ${color}; }
      p { color: #666; line-height: 1.6; }
    </style>
  </head>
  <body>
    <div class="container">
      <h1>${heading}</h1>
      ${body}
    </div>
  </body>
</html>`

export async function GET(request: NextRequest) {
  const email = request.nextUrl.searchParams.get('email')

  if (!email) {
    return NextResponse.json({ error: 'Email parameter required' }, { status: 400 })
  }

  try {
    await removeContactFromBrevoList(email, BREVO_LISTS.NEWSLETTER())

    return new NextResponse(
      html(
        'Unsubscribed',
        '✓ Unsubscribed',
        `<p>You have been successfully unsubscribed from the Tiqbooks newsletter.</p>
         <p>If you change your mind, you can always <a href="https://tiqbooks.com" style="color:#0f766e;">subscribe again</a>.</p>`,
        '#0f766e'
      ),
      { headers: { 'Content-Type': 'text/html' } }
    )
  } catch (error) {
    console.error('Unsubscribe error:', error)
    return new NextResponse(
      html(
        'Error',
        'Something went wrong',
        `<p>Please try again or contact us at <a href="mailto:info@tiqbooks.com" style="color:#0f766e;">info@tiqbooks.com</a></p>`,
        '#d32f2f'
      ),
      { status: 500, headers: { 'Content-Type': 'text/html' } }
    )
  }
}
