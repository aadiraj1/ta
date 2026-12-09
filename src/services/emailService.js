// Free Email Confirmation via EmailJS (https://www.emailjs.com/)
// Uses EmailJS REST API directly — no extra npm package required.
//
// Setup:
// 1. Create a free account at https://www.emailjs.com/
// 2. Add an Email Service (e.g. Gmail) -> copy Service ID
// 3. Create an Email Template with variables:
//    {{to_email}}, {{customer_name}}, {{warranty_code}}, {{product_name}},
//    {{vehicle_info}}, {{installation_date}}, {{warranty_years}}, {{installer_name}}
// 4. Copy your Public Key from Account -> API Keys
// 5. Add to your .env file:
//    VITE_EMAILJS_SERVICE_ID=your_service_id
//    VITE_EMAILJS_TEMPLATE_ID=your_template_id
//    VITE_EMAILJS_PUBLIC_KEY=your_public_key

const EMAILJS_ENDPOINT = 'https://api.emailjs.com/api/v1.0/email/send';

export function isEmailJSConfigured() {
  return Boolean(
    import.meta.env.VITE_EMAILJS_SERVICE_ID &&
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID &&
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
  );
}

export async function sendWarrantyConfirmationEmail({
  toEmail,
  customerName,
  warrantyCode,
  productName,
  vehicleInfo,
  installationDate,
  warrantyYears,
  installerName,
}) {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  if (!serviceId || !templateId || !publicKey) {
    // Graceful fallback when EmailJS keys are not yet configured in .env
    console.info('[EmailJS Demo Mode] Would send confirmation email to:', toEmail, {
      customerName,
      warrantyCode,
      productName,
      vehicleInfo,
      installationDate,
      warrantyYears,
      installerName,
    });
    return {
      sent: false,
      mode: 'demo',
      message:
        'EmailJS keys not set in .env yet (VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY). Warranty saved locally.',
    };
  }

  const response = await fetch(EMAILJS_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      service_id: serviceId,
      template_id: templateId,
      user_id: publicKey,
      template_params: {
        to_email: toEmail,
        customer_name: customerName,
        warranty_code: warrantyCode,
        product_name: productName,
        vehicle_info: vehicleInfo,
        installation_date: installationDate,
        warranty_years: String(warrantyYears),
        installer_name: installerName,
      },
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`EmailJS failed (${response.status}): ${errorText}`);
  }

  return {
    sent: true,
    mode: 'emailjs',
    message: `Confirmation email sent to ${toEmail} via EmailJS.`,
  };
}
