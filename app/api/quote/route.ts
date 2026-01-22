import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();

        const { firstName, lastName, email, phone, serviceType, message } = body;

        // Validate required fields
        if (!firstName || !lastName || !email || !serviceType) {
            return NextResponse.json(
                { success: false, error: 'Missing required fields' },
                { status: 400 }
            );
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return NextResponse.json(
                { success: false, error: 'Invalid email format' },
                { status: 400 }
            );
        }

        // TODO: Integrate with email service (Resend, SendGrid, or Nodemailer)
        // For now, we'll log the data and return success
        console.log('📧 New Quote Request:', {
            name: `${firstName} ${lastName}`,
            email,
            phone,
            serviceType,
            message,
            timestamp: new Date().toISOString(),
        });

        // Simulated email content for future integration
        const emailContent = `
      New Quote Request from SpeedScope Logistics Website
      ====================================================
      
      Customer Details:
      - Name: ${firstName} ${lastName}
      - Email: ${email}
      - Phone: ${phone || 'Not provided'}
      
      Service Requested: ${serviceType}
      
      Message:
      ${message || 'No additional message'}
      
      ====================================================
      This is an automated email from speedscopelogistics.com
    `;

        console.log(emailContent);

        // Return success response
        return NextResponse.json({
            success: true,
            message: 'Quote request received successfully. Our team will contact you within 24 hours.',
            data: {
                referenceId: `QR-${Date.now()}`,
                submittedAt: new Date().toISOString(),
            }
        });

    } catch (error) {
        console.error('Quote API Error:', error);
        return NextResponse.json(
            { success: false, error: 'Internal server error' },
            { status: 500 }
        );
    }
}
