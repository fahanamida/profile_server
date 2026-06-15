const express=require('express')
const router=express.Router()

const upload=require('../Middleware/multter')
const profileModel=require('../Models/profileModel')


router.post('/add',upload.single('image'),require('../Controllers/profileController').createProfile)

router.get('/getprofiles',require('../Controllers/profileController').getAllProfiles)

router.get('/get/:id',require('../Controllers/profileController').getProfileById);

router.put('/update/:id',upload.single('image'),require('../Controllers/profileController').updateProfile)

router.delete('/delete/:id',require('../Controllers/profileController').deleteProfile)

module.exports=router