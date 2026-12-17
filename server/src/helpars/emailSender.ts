import nodemailer from 'nodemailer';
import httpStatus from 'http-status';
import config from '../config';
import ApiError from '../errors/ApiErrors';

let transporter: nodemailer.Transporter | null = null;

const getTransporter = (): nodemailer.Transporter => {
  if (!config.emailSender.email || !config.emailSender.app_pass) {
    throw new ApiError(
      httpStatus.INTERNAL_SERVER_ERROR,
      'Email service is not configured'
    );
  }

  if (!transporter) {
    transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: config.emailSender.email,
        pass: config.emailSender.app_pass,
      },
    });
  }

  return transporter;
};

const emailSender = async (subject: string, email: string, html: string) => {
  const mailOptions = {
    from: `"Job Portal" <${config.emailSender.email}>`,
    to: email,
    subject,
    html,
  };

  try {
    const info = await getTransporter().sendMail(mailOptions);
    console.log('Email sent: ' + info.response);
  } catch (error: any) {
    if (error instanceof ApiError) throw error;
    console.error('Error sending email:', error);
    if (error.responseCode === 550) {
      throw new ApiError(
        httpStatus.BAD_REQUEST,
        'Invalid email address or blocked sender'
      );
    }

    if (error.responseCode === 421) {
      throw new ApiError(
        httpStatus.INTERNAL_SERVER_ERROR,
        'Service temporarily unavailable'
      );
    }

    throw new ApiError(
      httpStatus.INTERNAL_SERVER_ERROR,
      'Error sending email'
    );
  }
};

export default emailSender;
