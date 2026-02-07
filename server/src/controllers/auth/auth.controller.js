import { registerUser, loginUser } from "../../services/auth/auth.service.js";

export const register = async (req, res) => {
  const user = await registerUser(req.body);
  res.json({ success: true, data: user });
};

export const login = async (req, res) => {
  const { user, token } = await loginUser(req.body);

  res.cookie("token", token, {
    httpOnly: true,
    secure: false,          // ✅ allow HTTP
    sameSite: "lax",        // ✅ allow cross-origin
  });


  res.json({ success: true, data: { ...user._doc, token } });
};

export const me = async (req, res) => {
  res.json({ success: true, data: req.user });
};
