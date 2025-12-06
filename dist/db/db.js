import mongoose, { model } from "mongoose";
import { boolean, string } from "zod";
mongoose.connect(process.env.MONGODB_URL);
const contentType = ["photos", "videos", "twitter", "youtube"];
const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true }
});
const contentSchema = new mongoose.Schema({
    link: { type: String },
    type: { type: String, enum: contentType, required: true },
    title: { type: String, required: true },
    tags: [{ type: mongoose.Schema.Types.ObjectId, ref: "Tag" }],
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
});
const tagsSchema = new mongoose.Schema({
    title: { type: string, required: true, unique: true }
});
const linkSchema = new mongoose.Schema({
    hash: { type: string, required: true },
    userId: { type: mongoose.Types.ObjectId, ref: "User", required: true }
});
export const UserModel = model("User", userSchema);
export const ContentModel = model("Content", contentSchema);
export const LinkModel = model("links", linkSchema);
export const TagsModel = model("Tag", tagsSchema);
//# sourceMappingURL=db.js.map