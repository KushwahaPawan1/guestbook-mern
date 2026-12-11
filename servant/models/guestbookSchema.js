const mongoose = require("mongoose");

const guestbookSchema = new mongoose.Schema({
    name:{type:String, default:"Anonymous"},
    message:{type:String, required:true},
   },
   {
    timestamps:true
}
);

module.exports = mongoose.model("Message", guestbookSchema);