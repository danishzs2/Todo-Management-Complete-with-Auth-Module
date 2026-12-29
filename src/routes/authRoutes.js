import {Router} from 'express';
import {validate} from '../middleware/validate.js';
import {signupSchema,loginSchema,emailSchema,codeSchema,resetSchema,signup,login,verifyAccount,resendVerification,forgotPassword,resetPassword} from '../controllers/authController.js';
const r=Router();
r.post('/signup',validate(signupSchema),signup);r.post('/login',validate(loginSchema),login);r.post('/verify-account',validate(codeSchema),verifyAccount);r.post('/resend-verification-code',validate(emailSchema),resendVerification);r.post('/forgot-password',validate(emailSchema),forgotPassword);r.post('/reset-password',validate(resetSchema),resetPassword);
export default r;
