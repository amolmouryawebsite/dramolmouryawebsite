/**
 * Centralized Data Services for Lead Capture and Registrations
 * Encapsulates Supabase data operations, attribution attachment, and error handling.
 */

import { supabase } from '../lib/supabase';
import { env } from '../config/env';
import { getAttribution } from '../utils/attribution';

/**
 * Non-blocking synchronization of lead submissions to Google Sheets
 * via Google Apps Script Web App.
 * Uses mode: 'no-cors' so client-side browsers can submit without CORS blocks.
 */
export async function syncToGoogleSheets(payload) {
  const scriptUrl = env.googleSheets?.scriptUrl;
  if (!scriptUrl) return;

  try {
    await fetch(scriptUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify({
        ...payload,
        submitted_at: new Date().toISOString(),
      }),
    });

    // Track conversion event in Google Analytics
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', 'generate_lead', {
        event_category: 'lead_capture',
        event_label: payload.form_type || payload.role || 'Lead Submission',
        course_name: payload.course_name || undefined
      });
    }
  } catch (err) {
    console.warn('[Services:syncToGoogleSheets] Non-blocking sync warning:', err);
  }
}

/**
 * Normalizes error messages from API or network exceptions
 */
export function formatErrorMessage(error, defaultMsg = 'An unexpected error occurred. Please try again.') {
  if (!error) return defaultMsg;
  if (typeof error === 'string') return error;
  if (error.message) return error.message;
  return defaultMsg;
}

/**
 * Submit general consultation / contact inquiry
 * Table: contact_submissions
 */
export async function submitContactInquiry(formData) {
  try {
    const attribution = getAttribution() || {};
    const cleanPhone = formData.phone?.trim();
    // In case the remote database schema retains a NOT NULL constraint on email,
    // construct a valid fallback identifier when the user leaves email blank.
    const providedEmail = formData.email?.trim();
    const fallbackEmail = cleanPhone ? `${cleanPhone.replace(/[^0-9]/g, '') || 'client'}@inquiry.dramolmourya.com` : 'no-email@dramolmourya.com';

    const payload = {
      name: formData.name?.trim(),
      phone: cleanPhone,
      email: providedEmail || fallbackEmail,
      role: formData.role?.trim() || null,
      source: formData.source || 'Contact Page',
      course_name: formData.courseName || null,
      message: formData.message?.trim() || null,
      acquisition_source: attribution.acquisition_source || 'WEBSITE',
      utm_source: attribution.utm_source || null,
      utm_medium: attribution.utm_medium || null,
      utm_campaign: attribution.utm_campaign || null,
      utm_content: attribution.utm_content || null,
      landing_page: attribution.landing_page || null
    };

    const { error } = await supabase
      .from('contact_submissions')
      .insert([payload]);

    if (error) throw error;

    // Dual-sync to Google Sheet (non-blocking)
    syncToGoogleSheets({
      form_type: payload.role || payload.source || 'Contact Inquiry',
      ...payload
    });

    return { data: true, error: null };
  } catch (err) {
    console.error('[Services:submitContactInquiry]', err);
    return { data: null, error: formatErrorMessage(err, 'Could not submit your inquiry. Please try again.') };
  }
}

/**
 * Submit course / program inquiry
 * Table: course_enquiries
 */
export async function submitCourseEnquiry({ courseName, name, phone, email, message }) {
  try {
    const attribution = getAttribution();
    const payload = {
      course_name: courseName,
      name: name?.trim(),
      phone: phone?.trim(),
      email: email?.trim() || null,
      message: message?.trim() || null,
      acquisition_source: attribution.acquisition_source || 'WEBSITE',
      utm_source: attribution.utm_source || null,
      utm_medium: attribution.utm_medium || null,
      utm_campaign: attribution.utm_campaign || null,
      utm_content: attribution.utm_content || null,
      landing_page: attribution.landing_page || null,
    };

    const { error } = await supabase
      .from('course_enquiries')
      .insert([payload]);

    if (error) throw error;

    // Dual-sync to Google Sheet (non-blocking)
    syncToGoogleSheets({
      form_type: 'Course Enquiry',
      ...payload
    });

    return { data: true, error: null };
  } catch (err) {
    console.error('[Services:submitCourseEnquiry]', err);
    return { data: null, error: formatErrorMessage(err, 'Failed to submit course enquiry.') };
  }
}

/**
 * Submit online workshop registration
 * Table: workshop_registrations
 */
export async function submitWorkshopRegistration({ name, phone }) {
  try {
    const attribution = getAttribution();
    const payload = {
      name: name?.trim(),
      phone: phone?.trim(),
      ...attribution
    };

    const { error } = await supabase
      .from('workshop_registrations')
      .insert([payload]);

    if (error) throw error;

    // Dual-sync to Google Sheet (non-blocking)
    syncToGoogleSheets({
      form_type: 'Online Workshop Registration',
      source: 'Online Workshop Registration',
      course_name: 'Real Estate Game Changer (RGC) Champions Workshop',
      ...payload
    });

    return { data: true, error: null };
  } catch (err) {
    console.error('[Services:submitWorkshopRegistration]', err);
    return { data: null, error: formatErrorMessage(err, 'Failed to complete registration.') };
  }
}

/**
 * Submit offline workshop registration
 * Centralized to contact_submissions table
 */
export async function submitOfflineRegistration({ name, phone }) {
  return submitContactInquiry({
    name,
    phone,
    role: 'Offline Workshop Registrant',
    source: 'Offline Workshop Registration',
    courseName: 'Offline Workshop'
  });
}

/**
 * Submit to workshop waitlist
 * Centralized to contact_submissions table
 */
export async function submitWorkshopWaitlist({ name, email, phone }) {
  return submitContactInquiry({
    name,
    email,
    phone,
    role: 'Workshop Waitlist',
    source: 'Workshop Waitlist',
    courseName: 'RGC Workshop Waitlist'
  });
}

/**
 * Fetch workshop schedule (static configuration)
 */
export async function fetchWorkshopSchedule() {
  return {
    workshopDate: "2026-08-25T18:00:00+05:30",
    offlineDate: null,
    workshopLocation: 'NAGPUR, MAHARASHTRA',
    error: null
  };
}
