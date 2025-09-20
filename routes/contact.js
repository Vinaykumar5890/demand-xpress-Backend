const contact = require("../models/Contacted")
const auth  = require("../middlewares/auth")
const express = require("express")
const router  = express.Router()

//Add new contact 
router.post("/add",auth,async(req,res)=>{
    const {name,email,mobile,address,userId} = req.body
    try{
        if(!name || !email || !mobile || !address){
            return res.status(400).json({msg:"All fields are required"})
        }
        const mobileNumberLength  = mobile.toString().length
        if(mobileNumberLength<10 || mobileNumberLength>10){
            return res.status(400).json({msg:"Mobile number must be 10 digits"})
        }
        const mobileExist = await contact.findOne({mobile})
        if(mobileExist) return res.status(400).json({msg:"Mobile number already exists"})
        
        //new Contact Saving 

        const newContact  = await new contact({name,email,mobile,address,userId})
        newContact.save()
        res.status(201).json({msg:"New contact added",newContact})
    }catch(err){
        res.status(400).json({msg: err.message} )
    }
})

// Get all contact 
router.get("/:userId", auth, async (req, res) => {
  const { userId } = req.params;

  try {
    // get all contacts for this user
    const contactData = await contact.find({ userId });

    if (contactData.length > 0) {
      return res.status(200).json({ msg: contactData });
    } else {
      return res.status(404).json({ msg: "No contacts found for this user" });
    }
  } catch (err) {
    res.status(400).json({ msg: err.message });
  }
});


//Edit contact 
router.put("/edit/:id",auth,async (req, res) => {
  const { id } = req.params;
  const { name, email, mobile ,address} = req.body;

  try {
    if (!name && !email && !mobile && !address) {
      return res.status(400).json({ msg: "At least one field is required to update" });
    }
    const mobileNumberLength  = mobile.toString().length
        if(mobileNumberLength<10 || mobileNumberLength>10){
            return res.status(400).json({msg:"Mobile number must be 10 digits"})
        }


    const updatedContact = await contact.findByIdAndUpdate(
      id,
      { name, email, mobile ,address},
      { new: true, runValidators: true } // return updated doc + validate schema
    );

    if (!updatedContact) {
      return res.status(404).json({ msg: "Contact not found" });
    }

    res.status(200).json({ msg: "Contact updated successfully", contact: updatedContact });
  } catch (err) {
    console.error(err);
    return res.status(400).json({ msg: err.message });
  }
});

// Delete contact 
router.delete("/delete/:id", auth, async (req, res) => {
  const { id } = req.params;
  try {
    const deletingContact = await contact.findByIdAndDelete(id);

    if (deletingContact) {
      return res.status(200).json({ msg: "Contact deleted successfully" });
    } else {
      return res.status(404).json({ msg: "Contact not found" });
    }
  } catch (err) {
    return res.status(400).json({ msg: err.message });
  }
});

module.exports = router