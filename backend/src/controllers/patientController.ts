import { Request, Response } from 'express';
import Patient, { IPatient } from '../models/Patient';

// @desc    Get all patients
// @route   GET /api/patients
// @access  Public
export const getPatients = async (req: Request, res: Response): Promise<void> => {
  try {
    const patients = await Patient.find({});
    res.status(200).json(patients);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get patient by ID
// @route   GET /api/patients/:id
// @access  Public
export const getPatientById = async (req: Request, res: Response): Promise<void> => {
  try {
    const patient = await Patient.findById(req.params.id);
    if (patient) {
      res.status(200).json(patient);
    } else {
      res.status(404).json({ message: 'Patient not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Create a patient
// @route   POST /api/patients
// @access  Public
export const createPatient = async (req: Request, res: Response): Promise<void> => {
  try {
    const { firstName, lastName, dateOfBirth, gender, phoneNumber, email, address } = req.body;

    const patientExist = await Patient.findOne({ email });
    if (patientExist) {
      res.status(400).json({ message: 'Patient with this email already exists' });
      return;
    }

    const patient = await Patient.create({
      firstName,
      lastName,
      dateOfBirth,
      gender,
      phoneNumber,
      email,
      address,
    });

    res.status(201).json(patient);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Update a patient
// @route   PUT /api/patients/:id
// @access  Public
export const updatePatient = async (req: Request, res: Response): Promise<void> => {
  try {
    const { firstName, lastName, dateOfBirth, gender, phoneNumber, email, address } = req.body;

    const patient = await Patient.findById(req.params.id);

    if (patient) {
      patient.firstName = firstName || patient.firstName;
      patient.lastName = lastName || patient.lastName;
      patient.dateOfBirth = dateOfBirth || patient.dateOfBirth;
      patient.gender = gender || patient.gender;
      patient.phoneNumber = phoneNumber || patient.phoneNumber;
      patient.email = email || patient.email;
      patient.address = address || patient.address;

      const updatedPatient = await patient.save();
      res.status(200).json(updatedPatient);
    } else {
      res.status(404).json({ message: 'Patient not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Delete a patient
// @route   DELETE /api/patients/:id
// @access  Public
export const deletePatient = async (req: Request, res: Response): Promise<void> => {
  try {
    const patient = await Patient.findById(req.params.id);

    if (patient) {
      await patient.remove();
      res.status(200).json({ message: 'Patient removed' });
    } else {
      res.status(404).json({ message: 'Patient not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};