import { Request, Response } from 'express';
import Visit, { IVisit } from '../models/Visit';
import Patient from '../models/Patient';

// @desc    Get all visits
// @route   GET /api/visits
// @access  Public
export const getVisits = async (req: Request, res: Response): Promise<void> => {
  try {
    const visits = await Visit.find({}).populate('patient', 'firstName lastName');
    res.status(200).json(visits);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get visits by patient ID
// @route   GET /api/visits/patient/:patientId
// @access  Public
export const getVisitsByPatientId = async (req: Request, res: Response): Promise<void> => {
  try {
    const visits = await Visit.find({ patient: req.params.patientId })
      .populate('patient', 'firstName lastName')
      .sort({ visitDate: -1 });
    res.status(200).json(visits);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get visit by ID
// @route   GET /api/visits/:id
// @access  Public
export const getVisitById = async (req: Request, res: Response): Promise<void> => {
  try {
    const visit = await Visit.findById(req.params.id).populate('patient', 'firstName lastName');
    if (visit) {
      res.status(200).json(visit);
    } else {
      res.status(404).json({ message: 'Visit not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Create a visit
// @route   POST /api/visits
// @access  Public
export const createVisit = async (req: Request, res: Response): Promise<void> => {
  try {
    const { patientId, doctorId, visitDate, visitType, chiefComplaint, diagnosisCodes, procedures, notes } = req.body;

    const patientExist = await Patient.findById(patientId);
    if (!patientExist) {
      res.status(404).json({ message: 'Patient not found' });
      return;
    }

    const visit = await Visit.create({
      patient: patientId,
      doctorId,
      visitDate,
      visitType,
      chiefComplaint,
      diagnosisCodes,
      procedures,
      notes,
    });

    res.status(201).json(visit);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Update a visit
// @route   PUT /api/visits/:id
// @access  Public
export const updateVisit = async (req: Request, res: Response): Promise<void> => {
  try {
    const { patientId, doctorId, visitDate, visitType, chiefComplaint, diagnosisCodes, procedures, notes } = req.body;

    const visit = await Visit.findById(req.params.id);

    if (visit) {
      visit.patient = patientId || visit.patient;
      visit.doctorId = doctorId || visit.doctorId;
      visit.visitDate = visitDate || visit.visitDate;
      visit.visitType = visitType || visit.visitType;
      visit.chiefComplaint = chiefComplaint || visit.chiefComplaint;
      visit.diagnosisCodes = diagnosisCodes || visit.diagnosisCodes;
      visit.procedures = procedures || visit.procedures;
      visit.notes = notes || visit.notes;

      const updatedVisit = await visit.save();
      res.status(200).json(updatedVisit);
    } else {
      res.status(404).json({ message: 'Visit not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Delete a visit
// @route   DELETE /api/visits/:id
// @access  Public
export const deleteVisit = async (req: Request, res: Response): Promise<void> => {
  try {
    const visit = await Visit.findById(req.params.id);

    if (visit) {
      await visit.remove();
      res.status(200).json({ message: 'Visit removed' });
    } else {
      res.status(404).json({ message: 'Visit not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};