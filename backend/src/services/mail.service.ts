import nodemailer from 'nodemailer';
import { env } from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';
import type { InquiryInput } from '../validators/inquiry.validator.js';

export interface MailResult {
  messageId: string;
  stubbed: boolean;
}

const isPlaceholderSmtp = (): boolean =>
  env.SMTP_HOST === 'smtp.example.com' ||
  env.SMTP_USER === 'your-smtp-user' ||
  env.SMTP_PASS === 'your-smtp-password';

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const sanitizeHeaderValue = (value: string): string => value.replace(/[\r\n]+/g, ' ').trim();

const createTransporter = (stubbed: boolean) => {
  if (stubbed) {
    return nodemailer.createTransport({ jsonTransport: true });
  }

  return nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_PORT === 465,
    auth: {
      user: env.SMTP_USER,
      pass: env.SMTP_PASS,
    },
  });
};

export const sendInquiryEmail = async (inquiry: InquiryInput): Promise<MailResult> => {
  const stubbed = isPlaceholderSmtp();

  if (stubbed && env.NODE_ENV === 'production') {
    throw new ApiError(503, 'Email delivery service is not configured');
  }

  const transporter = createTransporter(stubbed);
  const safeCompany = inquiry.company?.trim() || undefined;
  const safePhone = inquiry.phone?.trim() || undefined;

  const textLines = [
    'New Corporate Inquiry — COVENANT',
    '---------------------------------',
    `Name: ${inquiry.name}`,
    `Email: ${inquiry.email}`,
    ...(safeCompany ? [`Company: ${safeCompany}`] : []),
    ...(safePhone ? [`Phone: ${safePhone}`] : []),
    '',
    'Message:',
    inquiry.message,
  ];

  const html = `
    <h2>New Corporate Inquiry &mdash; COVENANT</h2>
    <p><strong>Name:</strong> ${escapeHtml(inquiry.name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(inquiry.email)}</p>
    ${safeCompany ? `<p><strong>Company:</strong> ${escapeHtml(safeCompany)}</p>` : ''}
    ${safePhone ? `<p><strong>Phone:</strong> ${escapeHtml(safePhone)}</p>` : ''}
    <hr />
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(inquiry.message).replace(/\n/g, '<br />')}</p>
  `;

  const headerName = sanitizeHeaderValue(inquiry.name);
  const headerCompany = safeCompany ? sanitizeHeaderValue(safeCompany) : undefined;
  const subject = headerCompany
    ? `COVENANT Inquiry from ${headerName} (${headerCompany})`
    : `COVENANT Inquiry from ${headerName}`;

  const info = await transporter.sendMail({
    from: `"COVENANT Inquiries" <${env.SMTP_USER}>`,
    to: env.MAIL_TO,
    replyTo: sanitizeHeaderValue(inquiry.email),
    subject,
    text: textLines.join('\n'),
    html,
  });

  if (stubbed && env.NODE_ENV === 'development') {
    console.info('[MailService] SMTP not configured (development mode); inquiry logged:', {
      messageId: info.messageId,
      name: inquiry.name,
      email: inquiry.email,
      ...(safeCompany ? { company: safeCompany } : {}),
      ...(safePhone ? { phone: safePhone } : {}),
      message: inquiry.message,
    });
  }

  return {
    messageId: info.messageId,
    stubbed,
  };
};
