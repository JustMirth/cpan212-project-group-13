import { User } from "../models/userModel.js";


export async function getCommunityEmails(req, res, next) {
    try {
        res.status(200).json({
            emails: req.user.communityEmails,
        });
    } catch (error) {
        next(error);
    }
}

export async function addCommunityEmail(req, res, next) {
    try {
        const email = req.body.email?.trim().toLowerCase();

        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({
                error: {
                    message: "A valid email address is required",
                    details: null,
                },
            });
        }

        if (email === req.user.email) {
            return res.status(400).json({
                error: {
                    message: "You cannot add your own email address",
                    details: null,
                },
            });
        }

        const userToAdd = await User.findOne({ email });

        if (!userToAdd) {
            return res.status(404).json({
                error: {
                    message: "No user found with that email address",
                    details: null,
                },
            });
        }

        if (req.user.communityEmails.includes(email)) {
            return res.status(409).json({
                error: {
                    message: "This email is already in your community list",
                    details: null,
                },
            });
        }

        req.user.communityEmails.push(email);
        await req.user.save();

        res.status(201).json({
            message: "Email added to your community list",
            emails: req.user.communityEmails,
        });
    } catch (error) {
        next(error);
    }
}

export async function removeCommunityEmail(req, res, next) {
    try {
        const email = req.params.email.toLowerCase();

        if (!req.user.communityEmails.includes(email)) {
            return res.status(404).json({
                error: {
                    message: "Email not found in your community list",
                    details: null,
                },
            });
        }

        req.user.communityEmails = req.user.communityEmails.filter(
            (savedEmail) => savedEmail !== email
        );

        await req.user.save();

        res.status(200).json({
            message: "Email removed from your community list",
            emails: req.user.communityEmails,
        });
    } catch (error) {
        next(error);
    }
}