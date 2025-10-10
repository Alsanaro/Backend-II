import { UserCurrentDTO } from '../dtos/userCurrent.dto.js';

export class SessionsController {
  constructor({ authService }) {
    this.authService = authService;
  }

  register = async (req, res) => {
    try {
      const user = await this.authService.register(req.body);
      res.status(201).json({ status: 'success', payload: { id: user._id, email: user.email } });
    } catch (e) {
      res.status(500).json({ status: 'error', error: e.message });
    }
  };

  login = async (req, res) => {
    try {
      const { email, password } = req.body;
      const result = await this.authService.login(email, password);
      if (!result) return res.status(401).json({ status: 'error', error: 'Credenciales inválidas' });
      res.json({ status: 'success', token: result.token });
    } catch (e) {
      res.status(500).json({ status: 'error', error: e.message });
    }
  };

  current = async (req, res) => {
    const dto = new UserCurrentDTO(req.user);
    res.json({ status: 'success', user: dto });
  };

  requestReset = async (req, res) => {
    try {
      console.log('[RECOVER] body:', req.body);
      const { email } = req.body;
      await this.authService.requestPasswordReset(email);
      console.log('[RECOVER] done for:', email);   
      res.json({ status: 'success' });
    } catch (e) {
      res.status(500).json({ status: 'error', error: e.message });
    }
  };

  resetPassword = async (req, res) => {
    try {
      const { token, rid } = req.query;
      const { newPassword } = req.body;
      const out = await this.authService.resetPassword(rid, token, newPassword);
      if (!out.ok) {
        const map = { invalid_or_expired: 400, invalid_token: 400, same_password: 400, user_not_found: 404 };
        return res.status(map[out.reason] || 400).json({ status: 'error', error: out.reason });
      }
      res.json({ status: 'success' });
    } catch (e) {
      res.status(500).json({ status: 'error', error: e.message });
    }
  };
}