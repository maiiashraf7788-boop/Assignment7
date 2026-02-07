import { userModel } from "./User.model.js";
import { commentModel } from "./comment.model.js";
import { postModel } from "./post.model.js";

//user to post
userModel.hasMany(postModel, { foreignKey: "userId" });
postModel.belongsTo(userModel, { foreignKey: "userId" });

//post to comment
postModel.hasMany(commentModel, { foreignKey: "postId" });
commentModel.belongsTo(postModel, { foreignKey: "postId" });

// user to comment
userModel.hasMany(commentModel, { foreignKey: "userId" });
commentModel.belongsTo(userModel, { foreignKey: "userId" });

export { userModel, commentModel, postModel };
