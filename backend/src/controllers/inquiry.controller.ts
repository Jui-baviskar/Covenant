import { sendInquiryEmail } from '../services/mail.service.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { inquirySchema } from '../validators/inquiry.validator.js';

export const createInquiry = asyncHandler(async (req, res) => {
  const payload = inquirySchema.parse(req.body);
  const mailResult = await sendInquiryEmail({
    name: payload.name,
    email: payload.email,
    company: payload.company,
    phone: payload.phone,
    message: payload.message,
  });

  res.status(200).json({
    success: true,
    message: 'Inquiry received successfully',
    data: {
      id: mailResult.messageId,
      receivedAt: new Date().toISOString(),
      stubbed: mailResult.stubbed,
    },
  });
});
