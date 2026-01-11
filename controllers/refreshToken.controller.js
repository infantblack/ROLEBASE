// import { verify } from 'jsonwebtoken';
// import { generateAccessToken } from '../utils/token.util';

// export function refreshAccessToken(req, res) {
//   const { refreshToken } = req.body;

//   if (!refreshToken) {
//     return res.status(401).json({
//       message: 'Refresh token required'
//     });
//   }

//   try {
//     const decoded = verify(
//       refreshToken,
//       process.env.JWT_REFRESH_SECRET
//     );

//     const newAccessToken = generateAccessToken({ id: decoded.id });

//     res.status(200).json({
//       accessToken: newAccessToken
//     });
//   } catch (error) {
//     return res.status(403).json({
//       message: 'Invalid or expired refresh token'
//     });
//   }
// }

import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import RefreshToken from '../models/RefreshToken.model.js';
import {
  generateAccessToken,
  generateRefreshToken
} from '../utils/token.util.js';

export const refreshAccessToken = async (req, res) => {
  const { refreshToken } = req.body;

  if (!refreshToken) {
    return res.status(401).json({
      message: 'Refresh token required'
    });
  }

  try {
    const decoded = jwt.verify(
      refreshToken,
      process.env.JWT_REFRESH_SECRET
    );

    const tokenHash = crypto
      .createHash('sha256')
      .update(refreshToken)
      .digest('hex');

    const storedToken = await RefreshToken.findOne({ tokenHash });

    if (!storedToken) {
      return res.status(403).json({
        message: 'Refresh token reuse detected'
      });
    }

    // 🔥 Rotate refresh token
    await RefreshToken.deleteOne({ tokenHash });

    const newAccessToken = generateAccessToken({
      _id: decoded.id,
      roles: decoded.roles
    });

    const newRefreshToken = generateRefreshToken({
      _id: decoded.id
    });

    const newHash = crypto
      .createHash('sha256')
      .update(newRefreshToken)
      .digest('hex');

    await RefreshToken.create({
      userId: decoded.id,
      tokenHash: newHash,
      expiresAt: new Date(
        Date.now() + 7 * 24 * 60 * 60 * 1000
      )
    });

    res.status(200).json({
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
      expiresIn: process.env.ACCESS_TOKEN_EXPIRE
    });
  } catch (error) {
    return res.status(403).json({
      message: 'Invalid or expired refresh token'
    });
  }
};
