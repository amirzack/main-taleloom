const getTokenFromHeader = (req) => {
  const token = req?.headers?.authorization?.split(" ")[1];
  if (token === undefined) {
    return "no valid token found";
  } else {
    return token;
  }
};

export default getTokenFromHeader;
