import { Schema, model, models, Document, Model, Types } from "mongoose";
import User from "./user.model";
import Question from "./question.model";
import Answer from "./answer.model";
import Tag from "./tag.model";

export interface IInteraction extends Document {
  user: Types.ObjectId; // Reference to user
  action: string;
  question: Types.ObjectId; // Reference to question
  answer: Types.ObjectId; // Reference to answer
  tags: Types.ObjectId[]; // Reference to tag
  createdAt: Date;
}

const InteractionSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: User, required: true },
  action: { type: String, required: true },
  question: { type: Schema.Types.ObjectId, ref: Question },
  answer: { type: Schema.Types.ObjectId, ref: Answer },
  tags: [{ type: Schema.Types.ObjectId, ref: Tag }],
  createAt: { type: Date, default: Date.now },
});

const Interaction: Model<IInteraction> =
  (models.Interaction as Model<IInteraction>) ||
  model<IInteraction>("Interaction", InteractionSchema);

export default Interaction;
