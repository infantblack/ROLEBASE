// import { verify } from 'jsonwebtoken';

// const authenticate = (req, res, next) => {
//   const authHeader = req.headers.authorization;

//   if (!authHeader || !authHeader.startsWith('Bearer')) {
//     return res.status(401).json({
//       message: 'Token missing',
//       code: 'NO_TOKEN'
//     });
//   }

//   const token = authHeader.split(' ')[1];

//   try {
//     const decoded = verify(token, process.env.JWT_ACCESS_SECRET);
//     req.user = decoded;
//     next();
//   } catch (error) {
//     if (error.name === 'TokenExpiredError') {
//       return res.status(401).json({
//         message: 'Access token expired',
//         code: 'TOKEN_EXPIRED'
//       });
//     }

//     return res.status(401).json({
//       message: 'Invalid token',
//       code: 'TOKEN_INVALID'
//     });
//   }
// };

// export default authenticate;


import jwt from 'jsonwebtoken';

const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith('Bearer')) {
    return res.status(401).json({
      message: 'No token provided',
      code: 'NO_TOKEN'
    });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);

    req.user = {
      id: decoded.id,
      roles: decoded.roles
    };

    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        message: 'Access token expired',
        code: 'TOKEN_EXPIRED'
      });
    }

    return res.status(401).json({
      message: 'Invalid access token',
      code: 'TOKEN_INVALID'
    });
  }
};

export default authenticate;
