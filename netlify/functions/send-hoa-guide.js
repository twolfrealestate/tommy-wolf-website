import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

// Emails the yearly HOA guide PDF. The PDF for each year lives at
// public/downloads/{year}-daybreak-hoa-guide.pdf, so a new year needs no change here.
export const handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: JSON.stringify({ error: 'Method not allowed' }) }
  }

  let data
  try {
    data = JSON.parse(event.body || '{}')
  } catch {
    return { statusCode: 400, body: JSON.stringify({ error: 'Invalid JSON body' }) }
  }

  const email = String(data.email || '').trim()
  const year = String(data.year || '')
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !/^\d{4}$/.test(year)) {
    return { statusCode: 400, body: JSON.stringify({ error: 'Valid email and year are required' }) }
  }

  // Only greet by name when it looks like a name, so the form cannot be used to send links or HTML.
  const firstName = String(data.firstName || '').trim()
  const greeting = /^[\p{L}' -]{1,40}$/u.test(firstName) ? `Hi ${firstName},` : 'Hi,'

  const pdfUrl = `https://movetodaybreak.com/downloads/${year}-daybreak-hoa-guide.pdf`

  try {
    // A missing file returns the website's home page instead of a 404, so check that it is really a PDF.
    const check = await fetch(pdfUrl, { method: 'HEAD' })
    if (!check.ok || !(check.headers.get('content-type') || '').includes('application/pdf')) {
      throw new Error(`Guide PDF not found: ${pdfUrl}`)
    }

    const { error } = await resend.emails.send({
      from: process.env.NEWSLETTER_FROM_EMAIL,
      to: email,
      // Set HOA_GUIDE_REPLY_TO in Netlify to choose the inbox that replies go to.
      ...(process.env.HOA_GUIDE_REPLY_TO ? { replyTo: process.env.HOA_GUIDE_REPLY_TO } : {}),
      subject: `Your ${year} Daybreak HOA and Amenities Guide`,
      html: `<!DOCTYPE html>
<html lang="en">
  <body style="margin:0; padding:32px 16px; background-color:#FAFAF8; font-family:Arial, Helvetica, sans-serif; font-size:16px; line-height:1.6; color:#333333;">
    <div style="max-width:560px; margin:0 auto;">
      <p>${greeting}</p>
      <p>Your ${year} Daybreak HOA and Amenities Guide is attached. It covers monthly costs, amenities and what changed, neighborhood by neighborhood.</p>
      <p>Two homes on nearby streets can belong to different associations. If you have a specific address in mind, text it to me at 801-580-0647 and I'll look up its HOA costs.</p>
      <p>You're also signed up for my Daybreak newsletter. Every issue has an unsubscribe link.</p>
      <p>Tommy Wolf, REALTOR®<br />The Lawson Team at eXp Realty<br /><a href="https://movetodaybreak.com" style="color:#7A5F1C;">movetodaybreak.com</a></p>
    </div>
  </body>
</html>`,
      attachments: [{ filename: `${year}-Daybreak-HOA-and-Amenities-Guide.pdf`, path: pdfUrl }],
    })
    if (error) throw new Error('Guide email failed: ' + JSON.stringify(error))

    return { statusCode: 200, body: JSON.stringify({ success: true }) }
  } catch (err) {
    console.error(err)
    return { statusCode: 500, body: JSON.stringify({ error: 'Failed to send guide' }) }
  }
}
