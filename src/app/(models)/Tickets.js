// Note: the folders which have their name in () round brackets are not included in the app router's routing

import mongoose from "mongoose";
const { Schema } = mongoose;
// Connected to the mongodb Atlas database
mongoose.connect(process.env.MONGODB_URI);

mongoose.Promise = global.Promise;

const ticketSchema = new Schema(
  {
    title: String,
    description: String, 
    priority: Number,
    progress: Number,
    status: String,
    active: Boolean,
    category:String,
  },
  {
    timestamps: true,
  }
);

const Ticket = mongoose.models.Ticket || mongoose.model("Ticket", ticketSchema);
export default Ticket;
