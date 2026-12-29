import nodemailer from 'nodemailer';
export async function sendCode(to, subject, code, purpose) {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.log(`[DEV ${purpose} CODE] ${to}: ${code}`);
    return;
  }
  const transporter = nodemailer.createTransport({host:process.env.SMTP_HOST, port:Number(process.env.SMTP_PORT || 587), secure:String(process.env.SMTP_SECURE)==='true', auth:{user:process.env.SMTP_USER, pass:process.env.SMTP_PASS}});
  await transporter.sendMail({from:process.env.MAIL_FROM || process.env.SMTP_USER, to, subject, text:`Your ${purpose} code is ${code}. It expires in 10 minutes.`});
}
