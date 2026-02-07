import { userModel } from "../../database/model/User.model.js";
import { ValidationError } from "sequelize";

export const signUp = async (data) => {
  const { name, email, password, role } = data;
  const userExists = await userModel.findOne({ where: { email } });
  if (userExists) {
    return null;
  }
  const user = userModel.build({ name, email, password, role });
  await user.save();
  return user;
};

export const createOrUpdate = async (id, data) => {
  const [user, created] = await userModel.upsert(
    { id, ...data },
    { validate: false },
  );
  return user;
};

export const getUserByEmail = async (email) => {
  const user = await userModel.findOne({ where: { email: email } });
  return user;
};

export const getUserById=async(id)=>{
    const user = await userModel.findByPk(id, {attributes:{exclude:["role"]}})
    return user
}
