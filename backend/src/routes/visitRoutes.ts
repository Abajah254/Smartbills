import { Router } from 'express';
import { getVisits, getVisitById, getVisitsByPatientId, createVisit, updateVisit, deleteVisit } from '../controllers/visitController';

const router = Router();

router.route('/')
  .get(getVisits)
  .post(createVisit);

router.route('/:id')
  .get(getVisitById)
  .put(updateVisit)
  .delete(deleteVisit);

router.route('/patient/:patientId')
  .get(getVisitsByPatientId);

export default router;