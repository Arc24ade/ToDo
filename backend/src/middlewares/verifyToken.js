import jwt from 'jsonwebtoken';

export const tokenAuthentication = (req, res, next) => {
    try {
        const header = req.header('Authorization');

        if (!header || !header.startsWith('Bearer ')) {
            return res.status(401).json({
                msg: "Authorization token is missing or invalid!"
            });
        }

        const token = header.split(' ')[1];

        if (!token) {
            return res.status(401).json({
                msg: "Token is missing!"
            });
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user = decoded;

        next();

    } catch (error) {
        console.log(error);

        return res.status(401).json({
            msg: "Invalid or expired token!"
        });
    }
};
