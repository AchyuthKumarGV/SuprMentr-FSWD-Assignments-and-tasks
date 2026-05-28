let isLoggedIn = false;

const authMiddleware = (req, res, next) => {
  if (!isLoggedIn) {
    return res.status(403).json({ message: "Please login first" });
  }
  next();
};

const setLogin = () => {
  isLoggedIn = true;
};

module.exports = { authMiddleware, setLogin };