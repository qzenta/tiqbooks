import { NextRequest, NextResponse } from 'next/server'
import { supabaseServer } from '@/lib/supabase-server'
import { courseEmailTemplate } from '@/lib/email'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function GET(request: NextRequest) {
  // Verify cron secret
  const secret = request.headers.get('x-cron-secret')
  if (secret !== process.env.CRON_SECRET) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    let emailsSent = 0
    let errors: string[] = []

    // Get all active enrollments (where completed_at is null)
    const { data: enrollments, error: enrollError } = await supabaseServer
      .from('course_enrollments')
      .select('*, lead:leads(email, name), course:email_courses(*)')
      .is('completed_at', null)

    if (enrollError) {
      throw new Error(`Failed to fetch enrollments: ${enrollError.message}`)
    }

    if (!enrollments || enrollments.length === 0) {
      return NextResponse.json({
        success: true,
        message: 'No active enrollments to process',
        emailsSent: 0,
      })
    }

    // Process each enrollment
    for (const enrollment of enrollments) {
      try {
        const leadEmail = enrollment.lead?.email
        const leadName = enrollment.lead?.name || 'there'
        const enrollmentId = enrollment.id
        const courseName = enrollment.course?.title
        const courseId = enrollment.course?.id
        const currentIndex = enrollment.current_email_index || 0

        if (!leadEmail || !courseId) {
          errors.push(`Missing email or course for enrollment ${enrollmentId}`)
          continue
        }

        // Get the next email to send
        const { data: nextEmail, error: emailError } = await supabaseServer
          .from('course_emails')
          .select('*')
          .eq('course_id', courseId)
          .eq('sequence', currentIndex + 1)
          .single()

        if (emailError && emailError.code !== 'PGRST116') {
          errors.push(`Failed to fetch email for enrollment ${enrollmentId}`)
          continue
        }

        // If no next email, enrollment is complete
        if (!nextEmail) {
          // Mark enrollment as completed
          await supabaseServer
            .from('course_enrollments')
            .update({ completed_at: new Date().toISOString() })
            .eq('id', enrollmentId)

          continue
        }

        // Check if this email is ready to send (based on delay_hours)
        const enrolledAt = new Date(enrollment.enrolled_at).getTime()
        const emailReadyAt = enrolledAt + nextEmail.delay_hours * 60 * 60 * 1000
        const now = Date.now()

        // If email isn't ready yet, skip it
        if (now < emailReadyAt) {
          continue
        }

        // Get total emails in course for progress indicator
        const { data: courseEmails } = await supabaseServer
          .from('course_emails')
          .select('id')
          .eq('course_id', courseId)

        const totalEmails = courseEmails?.length || nextEmail.sequence

        // Send email using Resend
        const emailHtml = courseEmailTemplate(
          leadName,
          courseName || 'Course',
          nextEmail.subject,
          nextEmail.content,
          enrollment.course?.slug || '',
          nextEmail.sequence,
          totalEmails
        )

        const { error: sendError } = await resend.emails.send({
          from: process.env.RESEND_FROM_EMAIL || 'noreply@tiqbooks.com',
          to: leadEmail,
          subject: nextEmail.subject,
          html: emailHtml,
          replyTo: 'nerkke@gmail.com',
        })

        if (sendError) {
          errors.push(
            `Failed to send email to ${leadEmail}: ${sendError.message}`
          )
          continue
        }

        // Log the email send
        await supabaseServer.from('course_email_logs').insert([
          {
            enrollment_id: enrollmentId,
            course_email_id: nextEmail.id,
            sent_at: new Date().toISOString(),
          },
        ])

        // Update enrollment progress
        const isLastEmail = nextEmail.sequence === totalEmails
        await supabaseServer
          .from('course_enrollments')
          .update({
            current_email_index: currentIndex + 1,
            completed_at: isLastEmail ? new Date().toISOString() : null,
          })
          .eq('id', enrollmentId)

        emailsSent++
      } catch (err) {
        const errorMsg = err instanceof Error ? err.message : String(err)
        errors.push(`Enrollment processing error: ${errorMsg}`)
      }
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Course email cron job completed',
        emailsSent,
        totalEnrollments: enrollments.length,
        errors: errors.length > 0 ? errors : undefined,
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Course cron job error:', error)
    const errorMsg = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json(
      { error: 'Failed to send course emails', details: errorMsg },
      { status: 500 }
    )
  }
}
