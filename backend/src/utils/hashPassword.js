import bcrypt from "bcryptjs";

const encryptPassword = async(password)=>{
    const hashedPassword = await bcrypt.hash(password,10);
    return hashedPassword
}

export default encryptPassword;