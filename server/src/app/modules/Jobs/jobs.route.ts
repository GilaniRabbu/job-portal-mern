import express from 'express';
import { JobController } from './jobs.controller';
import auth from '../../middlewares/auth';

const router = express.Router();

router.post('/', auth(), JobController.createJob);
router.get('/', auth(), JobController.getMyJobs);
router.get('/all', JobController.getAllJobs);
router.put('/:id', auth(), JobController.updateJob);
router.delete('/:id', auth(), JobController.deleteJob);

export const JobsRoute = router;
