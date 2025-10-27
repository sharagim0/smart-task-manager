import nodemailer from 'nodemailer';

interface EmailOptions {
  to: string;
  subject: string;
  text: string;
  html?: string;
}

class EmailService {
  private transporter: nodemailer.Transporter;

  constructor() {
    this.transporter = nodemailer.createTransporter({
      host: process.env.EMAIL_HOST,
      port: Number(process.env.EMAIL_PORT),
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
  }

  async sendEmail({ to, subject, text, html }: EmailOptions): Promise<boolean> {
    try {
      const mailOptions = {
        from: process.env.EMAIL_USER,
        to,
        subject,
        text,
        html: html || text,
      };

      await this.transporter.sendMail(mailOptions);
      console.log(`Email sent to ${to}`);
      return true;
    } catch (error) {
      console.error('Email sending failed:', error);
      return false;
    }
  }

  async sendTaskReminder(to: string, taskTitle: string, dueDate: Date): Promise<boolean> {
    const subject = `Task Reminder: ${taskTitle}`;
    const text = `Your task "${taskTitle}" is due on ${dueDate.toLocaleDateString()}. Please complete it soon!`;
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333;">Task Reminder</h2>
        <p>Your task <strong>"${taskTitle}"</strong> is due on <strong>${dueDate.toLocaleDateString()}</strong>.</p>
        <p>Please complete it soon!</p>
        <hr style="margin: 20px 0;">
        <p style="color: #666; font-size: 12px;">This is an automated reminder from Smart Task Manager.</p>
      </div>
    `;

    return this.sendEmail({ to, subject, text, html });
  }

  async sendTaskAssignment(to: string, taskTitle: string, projectName: string): Promise<boolean> {
    const subject = `New Task Assignment: ${taskTitle}`;
    const text = `You have been assigned a new task "${taskTitle}" in project "${projectName}".`;
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333;">New Task Assignment</h2>
        <p>You have been assigned a new task:</p>
        <div style="background: #f5f5f5; padding: 15px; border-radius: 5px; margin: 15px 0;">
          <h3 style="margin: 0; color: #333;">${taskTitle}</h3>
          <p style="margin: 5px 0 0 0; color: #666;">Project: ${projectName}</p>
        </div>
        <p>Please log in to your Smart Task Manager to view and work on this task.</p>
        <hr style="margin: 20px 0;">
        <p style="color: #666; font-size: 12px;">This is an automated notification from Smart Task Manager.</p>
      </div>
    `;

    return this.sendEmail({ to, subject, text, html });
  }
}

export const emailService = new EmailService();
