import mongoose, { Schema, Document } from 'mongoose';
import { IPatient } from './Patient';

export interface IVisit extends Document {
  patient: mongoose.Types.ObjectId | IPatient;
  doctorId: mongoose.Types.ObjectId; // Reference to doctor/user
  visitDate: Date;
  visitType: 'Consultation' | 'Follow-up' | 'Procedure' | 'Telehealth';
  chiefComplaint?: string;
  diagnosisCodes?: string[]; // ICD-10 codes
  procedures?: string[]; // CPT codes
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const VisitSchema: Schema<IVisit> = new Schema({
  patient: { type: Schema.Types.ObjectId, ref: 'Patient', required: true },
  doctorId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  visitDate: { type: Date, required: true, default: Date.now },
  visitType: { type: String, enum: ['Consultation', 'Follow-up', 'Procedure', 'Telehealth'], required: true },
  chiefComplaint: { type: String },
  diagnosisCodes: { type: [String] },
  procedures: { type: [String] },
  notes: { type: String },
}, {
  timestamps: true,
});

export default mongoose.model<IVisit>('Visit', VisitSchema);