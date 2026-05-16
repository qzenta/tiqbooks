'use server'

import { supabaseServer } from '@/lib/supabase-server'

export interface EmailCourse {
  id: string
  title: string
  slug: string
  description: string
  category: string
  email_count: number
  created_at: string
}

export interface CourseEnrollment {
  id: string
  lead_id: number
  course_id: string
  enrolled_at: string
  completed_at: string | null
  current_email_index: number
}

export async function getAllCourses(): Promise<{
  success: boolean
  courses?: EmailCourse[]
  error?: string
}> {
  try {
    const { data, error } = await supabaseServer
      .from('email_courses')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      return { success: false, error: error.message }
    }

    return { success: true, courses: data || [] }
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : 'Failed to fetch courses',
    }
  }
}

export async function getCoursesByCategory(category: string): Promise<{
  success: boolean
  courses?: EmailCourse[]
  error?: string
}> {
  try {

    const { data, error } = await supabaseServer
      .from('email_courses')
      .select('*')
      .eq('category', category)
      .order('created_at', { ascending: false })

    if (error) {
      return { success: false, error: error.message }
    }

    return { success: true, courses: data || [] }
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : 'Failed to fetch courses',
    }
  }
}

export async function enrollInCourse(
  leadId: number,
  courseId: string
): Promise<{
  success: boolean
  enrollment?: CourseEnrollment
  error?: string
}> {
  try {

    const { data, error } = await supabaseServer
      .from('course_enrollments')
        .insert([
          {
            lead_id: leadId,
            course_id: courseId,
            enrolled_at: new Date().toISOString(),
            current_email_index: 0,
          },
        ])
        .select()
        .single()

    if (error) {
      if (error.code === '23505') {
        return {
          success: false,
          error: 'Already enrolled in this course',
        }
      }
      return { success: false, error: error.message }
    }

    return { success: true, enrollment: data }
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : 'Failed to enroll in course',
    }
  }
}

export async function getLeadEnrollments(leadId: number): Promise<{
  success: boolean
  enrollments?: CourseEnrollment[]
  error?: string
}> {
  try {

    const { data, error } = await supabaseServer
      .from('course_enrollments')
      .select('*')
      .eq('lead_id', leadId)
      .order('enrolled_at', { ascending: false })

    if (error) {
      return { success: false, error: error.message }
    }

    return { success: true, enrollments: data || [] }
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : 'Failed to fetch enrollments',
    }
  }
}

export async function getCoursesForEnrollment(
  leadId: number,
  category?: string
): Promise<{
  success: boolean
  courses?: EmailCourse[]
  error?: string
}> {
  try {

    // Get all courses
    let query = supabaseServer.from('email_courses').select('*')

    if (category) {
      query = query.eq('category', category)
    }

    const { data: allCourses, error: coursesError } = await query

    if (coursesError) {
      return { success: false, error: coursesError.message }
    }

    // Get enrolled courses for this lead
    const { data: enrolledCourses, error: enrollError } = await supabaseServer
      .from('course_enrollments')
      .select('course_id')
      .eq('lead_id', leadId)

    if (enrollError) {
      return { success: false, error: enrollError.message }
    }

    const enrolledCourseIds = new Set(
      (enrolledCourses || []).map((e) => e.course_id)
    )

    // Filter out already enrolled courses
    const availableCourses = (allCourses || []).filter(
      (course) => !enrolledCourseIds.has(course.id)
    )

    return { success: true, courses: availableCourses }
  } catch (err) {
    return {
      success: false,
      error:
        err instanceof Error ? err.message : 'Failed to fetch available courses',
    }
  }
}

export async function getCourseWithEmails(courseId: string): Promise<{
  success: boolean
  course?: EmailCourse & { emails: any[] }
  error?: string
}> {
  try {

    const { data: course, error: courseError } = await supabaseServer
      .from('email_courses')
      .select('*')
      .eq('id', courseId)
      .single()

    if (courseError) {
      return { success: false, error: courseError.message }
    }

    const { data: emails, error: emailsError } = await supabaseServer
      .from('course_emails')
      .select('*')
      .eq('course_id', courseId)
      .order('sequence', { ascending: true })

    if (emailsError) {
      return { success: false, error: emailsError.message }
    }

    return {
      success: true,
      course: {
        ...course,
        emails: emails || [],
      },
    }
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : 'Failed to fetch course',
    }
  }
}

export async function getActiveEnrollments(): Promise<{
  success: boolean
  enrollments?: (CourseEnrollment & { lead: any; course: EmailCourse })[]
  error?: string
}> {
  try {

    const { data, error } = await supabaseServer
      .from('course_enrollments')
      .select('*, lead:lead_id(email, name), course:course_id(*)')
      .is('completed_at', null)
      .order('enrolled_at', { ascending: true })

    if (error) {
      return { success: false, error: error.message }
    }

    return { success: true, enrollments: data || [] }
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : 'Failed to fetch enrollments',
    }
  }
}

export async function getNextEmailForEnrollment(enrollmentId: string): Promise<{
  success: boolean
  email?: any
  enrollment?: CourseEnrollment
  error?: string
}> {
  try {

    const { data: enrollment, error: enrollError } = await supabaseServer
      .from('course_enrollments')
      .select('*')
      .eq('id', enrollmentId)
      .single()

    if (enrollError) {
      return { success: false, error: enrollError.message }
    }

    if (!enrollment) {
      return { success: false, error: 'Enrollment not found' }
    }

    const { data: email, error: emailError } = await supabaseServer
      .from('course_emails')
      .select('*')
      .eq('course_id', enrollment.course_id)
      .eq('sequence', enrollment.current_email_index + 1)
      .single()

    if (emailError && emailError.code !== 'PGRST116') {
      return { success: false, error: emailError.message }
    }

    return {
      success: true,
      email: email || null,
      enrollment,
    }
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : 'Failed to fetch email',
    }
  }
}

export async function updateEnrollmentProgress(
  enrollmentId: string,
  currentIndex: number,
  completed: boolean = false
): Promise<{
  success: boolean
  error?: string
}> {
  try {

    const updateData: any = {
      current_email_index: currentIndex,
    }

    if (completed) {
      updateData.completed_at = new Date().toISOString()
    }

    const { error } = await supabaseServer
      .from('course_enrollments')
      .update(updateData)
      .eq('id', enrollmentId)

    if (error) {
      return { success: false, error: error.message }
    }

    return { success: true }
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : 'Failed to update enrollment',
    }
  }
}

export async function logCourseEmailSent(
  enrollmentId: string,
  courseEmailId: string
): Promise<{
  success: boolean
  error?: string
}> {
  try {

    const { error } = await supabaseServer.from('course_email_logs').insert([
      {
        enrollment_id: enrollmentId,
        course_email_id: courseEmailId,
        sent_at: new Date().toISOString(),
      },
    ])

    if (error) {
      return { success: false, error: error.message }
    }

    return { success: true }
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : 'Failed to log email send',
    }
  }
}
