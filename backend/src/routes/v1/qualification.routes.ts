import { Router } from 'express';
import { QualificationController } from '../../controllers/qualification.controller';
import { authenticate, authorize } from '../../middlewares/auth.middleware';

const router = Router();

router.use(authenticate);

// Public (authenticated) route to get list for dropdowns
router.get('/list', QualificationController.getActive);

// CRUD routes - Only Admin/SuperAdmin
router.post('/', authorize(['admin', 'super_admin']), QualificationController.create);
router.get('/', QualificationController.getAll);
router.get('/:id', QualificationController.getById);
router.put('/:id', authorize(['admin', 'super_admin']), QualificationController.update);
router.delete('/:id', authorize(['admin', 'super_admin']), QualificationController.delete);

export default router;
