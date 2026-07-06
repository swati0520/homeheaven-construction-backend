import express from 'express';
import { upload } from '../middleware/upload.js';
// import { fetchSettings, updateSettings } from '../controllers/settingsController.js';
import {fetchSettings, updateSettings} from '../controllers/settingsController.js'

const router = express.Router();

router.get('/getSettings', fetchSettings);
router.put('/updateSettings', upload.single('logo'), updateSettings);

export default router;
