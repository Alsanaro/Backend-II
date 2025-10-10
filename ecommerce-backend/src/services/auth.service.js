import bcrypt from 'bcrypt';
import { v4 as uuidv4 } from 'uuid';
import crypto from 'crypto';
import { generateToken } from '../utils/jwt.js';

const SALT_ROUNDS = 10;
const hash = (s)=> bcrypt.hashSync(s, bcrypt.genSaltSync(SALT_ROUNDS));
const compare = (p, h)=> bcrypt.compareSync(p, h);

export class AuthService {
  constructor({ userRepo, passwordResetRepo, mailer }) {
    this.userRepo = userRepo;
    this.passwordResetRepo = passwordResetRepo;
    this.mailer = mailer;
  }

  async register(data){ 
    data.password = hash(data.password);
    return this.userRepo.create(data);
  }

  async login(email, plain){
    const user = await this.userRepo.getByEmail(email);
    if(!user || !compare(plain, user.password)) return null;
    const token = generateToken({ uid: user._id, role: user.role, email: user.email });
    return { user, token };
  }

  async requestPasswordReset(email){
    const user = await this.userRepo.getByEmail(email);
    if(!user) return;

    const tokenPlain = uuidv4();
    const tokenHash = crypto.createHash('sha256').update(tokenPlain).digest('hex');
    const expiresAt = new Date(Date.now() + 60*60*1000); // 1 hora

    const pr = await this.passwordResetRepo.create({
      user: user._id,
      tokenHash,
      expiresAt
    });

    const resetUrl = `${process.env.BASE_URL}/api/sessions/reset?token=${tokenPlain}&rid=${pr._id}`;
    
    await this.mailer.sendMail({
      to: user.email,
      subject: 'Recupero de contraseña',
      html: `
        <p>Hola ${user.first_name},</p>
        <p>Hacé click para restablecer tu contraseña (expira en 1 hora):</p>
        <p><a href="${resetUrl}" target="_blank" style="padding:10px 16px;background:#1e90ff;color:#fff;text-decoration:none;border-radius:6px;">Restablecer contraseña</a></p>
      `
    });
  }

  async resetPassword(rid, tokenPlain, newPassword){
    const pr = await this.passwordResetRepo.findById(rid);
    if(!pr || pr.used || pr.expiresAt < new Date()) return { ok:false, reason:'invalid_or_expired' };

    const tokenHash = crypto.createHash('sha256').update(tokenPlain).digest('hex');
    if (tokenHash !== pr.tokenHash) return { ok:false, reason:'invalid_token' };

    const user = await this.userRepo.getById(pr.user);
    if(!user) return { ok:false, reason:'user_not_found' };

    if (bcrypt.compareSync(newPassword, user.password)) {
      return { ok:false, reason:'same_password' };
    }

    const hashed = hash(newPassword);
    await this.userRepo.update(user._id, { password: hashed });
    await this.passwordResetRepo.markUsed(pr._id);

    return { ok:true };
  }
}