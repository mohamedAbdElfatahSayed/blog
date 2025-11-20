const { sendResetPasswordLinkCtr, getResetPasswordLinkCtr, resetPasswordLinkCtr } = require('../controllers/resetPasswordController');

const router=require('express').Router();

router.post("/reset-password-link",sendResetPasswordLinkCtr)

router.route('/reset-password/:userId/:token')
      .get(getResetPasswordLinkCtr)
      .post(resetPasswordLinkCtr)
module.exports=router