import mongoose, { Document, Model, Schema } from "mongoose";

export interface IInquiryDocument extends Document {
  name: string;
  email: string;
  phone?: string;
  service: string;
  details: string;
  status: "new" | "contacted" | "closed";
  createdAt: Date;
  updatedAt: Date;
}

const InquirySchema: Schema<IInquiryDocument> = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 254,
    },
    phone: {
      type: String,
      trim: true,
      maxlength: 30,
    },
    service: {
      type: String,
      required: true,
      enum: [
        "Website Development",
        "App Development",
        "Custom Software",
        "Digital Marketing / SEO",
        "UI/UX or Creative Design",
        "Other",
      ],
    },
    details: {
      type: String,
      required: true,
      trim: true,
      minlength: 10,
      maxlength: 3000,
    },
    status: {
      type: String,
      enum: ["new", "contacted", "closed"],
      default: "new",
    },
  },
  { timestamps: true }
);

const Inquiry: Model<IInquiryDocument> =
  mongoose.models.Inquiry || mongoose.model<IInquiryDocument>("Inquiry", InquirySchema);

export default Inquiry;