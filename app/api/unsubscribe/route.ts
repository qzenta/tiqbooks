import { NextRequest, NextResponse } from 'next/server'
import { supabaseServer } from '@/lib/supabase-server'
import { removeContactFromBrevoList, BREVO_LISTS } from '@/lib/brevo-contacts'

const HTML = (title: string, heading: string, body: string, color: string) => `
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
    // Remove from Brevo newsletter list
    await removeContactFromBrevoList(email, BREVO_LISTS.NEWSLETTER())

    // Update Supabase CRM record
    await supabaseServer
      .from('leads')
      .update({ newsletter_subscribed: false, unsubscribed_at: new Date().toISOString() })
      .eq('email', email)
      .eq('form_type', 'newsletter')

    return new NextResponse(
      HTML(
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
      HTML(
        'Error',
        'Something went wrong',
        `<p>Please try again or contact us at <a href="mailto:info@tiqbooks.com" style="color:#0f766e;">info@tiqbooks.com</a></p>`,
        '#d32f2f'
      ),
      { status: 500, headers: { 'Content-Type': 'text/html' } }
    )
  }
}
