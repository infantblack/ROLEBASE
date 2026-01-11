// import { generateAccessToken, generateRefreshToken } from '../utils/token.util';

// export async function login(req, res) {
//   const { userId } = req.body; // assume validated user

//   const accessToken = generateAccessToken({ id: userId });
//   const refreshToken = generateRefreshToken({ id: userId });

//   res.status(200).json({
//     accessToken,
//     refreshToken
//   });
// }

import User from '../models/User.model.js';
import {
  generateAccessToken,
  generateRefreshToken
} from '../utils/token.util.js';

export const login = async (req, res) => {
  const { email } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

  res.status(200).json({
    accessToken,
    refreshToken,
    roles: user.roles,
    expiresIn: process.env.ACCESS_TOKEN_EXPIRE
  });
};
