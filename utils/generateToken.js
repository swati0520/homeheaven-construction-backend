import jwt from 'jsonwebtoken';


const generateToken = (user) => {
    return jwt.sign(
        {
            id:user.id,
            email:user.email,
            name:user.name
        },
        process.env.JWT_SECRET,
        { expiresIn: "366d" }
    )
}

export default generateToken;