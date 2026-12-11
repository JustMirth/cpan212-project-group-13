import express from "express";
import { requireAuth } from "../middleware/requireAuth.js";
import {
    getCommunityEmails,
    addCommunityEmail,
    removeCommunityEmail,
} from "../controllers/communityController.js";

const router = express.Router();

router.use(requireAuth);

router.get("/emails", getCommunityEmails);
router.post("/emails", addCommunityEmail);
router.delete("/emails/:email", removeCommunityEmail);

export default router;